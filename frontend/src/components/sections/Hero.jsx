import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import AIVisionScanner from '../effects/AIVisionScanner';
import TiltCard from '../effects/TiltCard';

const ROLES = ['AI Developer', 'Full Stack Developer', 'Computer Vision Engineer'];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-surface-dark"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Glow orbs */}
      <div className="orb w-96 h-96 bg-accent/10 top-20 -left-20 animate-pulse-slow" />
      <div className="orb w-72 h-72 bg-blue-500/10 bottom-20 right-10 animate-float" style={{ animationDelay: '2s' }} />
      <div className="orb w-48 h-48 bg-purple-500/10 top-1/2 right-1/3 animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="section-wrapper relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-mono text-accent tracking-widest uppercase">Available for work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-4"
            >
              <span className="text-gray-900 dark:text-white">Simon Leo</span>
              <br />
              <span className="gradient-text text-glow">Alexander</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mb-6"
            >
              <div className="flex flex-wrap gap-2">
                {ROLES.map((role, i) => (
                  <motion.span
                    key={role}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="tech-badge text-sm cursor-pointer"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {role}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl mb-8 leading-relaxed"
            >
              Building intelligent, real-time AI systems and scalable web platforms.
              Passionate about computer vision, agentic AI, and clean full-stack engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                href="/projects"
                className="btn-primary"
              >
                View Projects
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                href="/contact"
                className="btn-ghost"
              >
                Get In Touch
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-accent border border-gray-200 dark:border-surface-border hover:border-accent/40 transition-all"
              >
                <Download size={14} />
                Resume
              </motion.a>
            </motion.div>

            {/* Social + location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-4"
            >
              {[
                { icon: Github,   href: 'https://github.com/SimonLeo28' },
                { icon: Linkedin, href: 'https://linkedin.com/in/simon-leo-alexander-500983332' },
                { icon: Mail,     href: 'mailto:simon28.2004@gmail.com' },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center glass border border-gray-200/50 dark:border-surface-border text-gray-500 dark:text-gray-400 hover:text-accent hover:border-accent/50 transition-all"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
              <span className="h-6 w-px bg-gray-200 dark:bg-surface-border" />
              <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-500">
                <MapPin size={13} className="text-accent" />
                Bengaluru, India
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive AI Computer Vision Scanner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden lg:flex flex-col items-center justify-center relative"
          >
            {/* Holographic AI Vision HUD */}
            <AIVisionScanner />

            {/* Interactive Stat Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-12 w-full max-w-md"
            >
              <TiltCard maxTilt={5}>
                <div className="glass border border-accent/20 rounded-2xl p-4 flex items-center justify-around shadow-xl shadow-black/20">
                  <div className="text-center">
                    <div className="font-display font-bold text-2xl text-accent">8.9</div>
                    <div className="font-mono text-xs text-gray-400">CGPA (IT)</div>
                  </div>
                  <div className="w-px h-8 bg-surface-border" />
                  <div className="text-center">
                    <div className="font-display font-bold text-2xl text-accent">5+</div>
                    <div className="font-mono text-xs text-gray-400">AI Projects</div>
                  </div>
                  <div className="w-px h-8 bg-surface-border" />
                  <div className="text-center">
                    <div className="font-display font-bold text-2xl text-accent">2+</div>
                    <div className="font-mono text-xs text-gray-400">Internships</div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-gray-400 dark:text-gray-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={16} className="text-accent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
