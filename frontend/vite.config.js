import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { spawn } from 'child_process'
import net from 'net'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Helper to check if a port is actively open/in-use
function isPortActive(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const socket = new net.Socket()
    socket.setTimeout(400)
    socket.once('connect', () => {
      socket.destroy()
      resolve(true)
    })
    socket.once('timeout', () => {
      socket.destroy()
      resolve(false)
    })
    socket.once('error', () => {
      socket.destroy()
      resolve(false)
    })
    socket.connect(port, host)
  })
}

// Vite plugin to automatically start & manage backend lifecycle alongside frontend
function backendAutoRunner(backendPort) {
  let backendProcess = null

  const stopBackend = () => {
    if (backendProcess && !backendProcess.killed) {
      console.log('\n\x1b[33m[vite-backend]\x1b[0m Stopping backend server...')
      if (process.platform === 'win32' && backendProcess.pid) {
        try {
          spawn('taskkill', ['/pid', backendProcess.pid.toString(), '/f', '/t'], { stdio: 'ignore' })
        } catch {
          backendProcess.kill()
        }
      } else {
        backendProcess.kill('SIGTERM')
      }
      backendProcess = null
    }
  }

  const startBackend = async () => {
    // In CI or production build environments, do not auto-run dev backend
    if (process.env.CI || process.env.NODE_ENV === 'production') return

    const inUse = await isPortActive(backendPort)
    if (inUse) {
      console.log(`\x1b[32m[vite-backend]\x1b[0m Backend already running on port ${backendPort}.`)
      return
    }

    const backendDir = path.resolve(__dirname, '../backend')
    if (!fs.existsSync(backendDir)) {
      console.warn(`\x1b[33m[vite-backend] Backend directory not found at ${backendDir}\x1b[0m`)
      return
    }

    console.log(`\x1b[36m[vite-backend]\x1b[0m Automatically starting backend in ${backendDir} on port ${backendPort}...`)

    const nodemonPath = path.resolve(backendDir, 'node_modules/nodemon/bin/nodemon.js')
    const hasNodemon = fs.existsSync(nodemonPath)

    // Using process.execPath directly avoids Windows CVE spawn EINVAL with .cmd files
    const runner = process.execPath
    const runnerArgs = hasNodemon ? [nodemonPath, 'server.js'] : ['server.js']

    try {
      backendProcess = spawn(runner, runnerArgs, {
        cwd: backendDir,
        stdio: 'inherit',
        env: { ...process.env, PORT: String(backendPort) },
      })

      backendProcess.on('error', (err) => {
        console.error('\x1b[31m[vite-backend] Failed to start backend:\x1b[0m', err.message)
      })

      backendProcess.on('exit', (code) => {
        if (code !== 0 && code !== null) {
          console.warn(`\x1b[33m[vite-backend] Backend process exited with code ${code}\x1b[0m`)
        }
      })
    } catch (err) {
      console.warn('\x1b[33m[vite-backend] Could not auto-start backend process:\x1b[0m', err.message)
    }
  }

  return {
    name: 'vite-plugin-backend-runner',
    configureServer(server) {
      startBackend()

      server.httpServer?.on('close', stopBackend)
      process.on('exit', stopBackend)
      process.on('SIGINT', () => {
        stopBackend()
        process.exit()
      })
      process.on('SIGTERM', () => {
        stopBackend()
        process.exit()
      })
    },
    configurePreviewServer(server) {
      startBackend()
      server.httpServer?.on('close', stopBackend)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env files from backend directory, parent directory, and frontend directory
  const env = {
    ...loadEnv(mode, path.resolve(__dirname, '../backend'), ''),
    ...loadEnv(mode, '../', ''),
    ...loadEnv(mode, '.', ''),
  }

  const backendPort = Number(env.PORT || 5001)

  return {
    plugins: [
      react(),
      backendAutoRunner(backendPort),
      {
        name: 'html-env-replacement',
        transformIndexHtml(html) {
          return html.replace(/%TRACKER_IP%/g, env.TRACKER_IP || '')
        },
      },
    ],
    server: {
      port: 5175,
      proxy: {
        '/api': {
          target: `http://localhost:${backendPort}`,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'ui-vendor': ['framer-motion', 'lucide-react', 'swiper'],
            'http-vendor': ['axios'],
          },
        },
      },
      chunkSizeWarningLimit: 1000,
    },
  }
})
