import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Eye, Zap, Crosshair } from 'lucide-react';

export default function AIVisionScanner() {
  const [isHovered, setIsHovered] = useState(false);
  const [hudMode, setHudMode] = useState('DETECTION'); // 'DETECTION' or 'NEURAL_MESH'
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 20, y: -y * 20 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const toggleHudMode = () => {
    setHudMode((prev) => (prev === 'DETECTION' ? 'NEURAL_MESH' : 'DETECTION'));
  };

  return (
    <div
      className="relative flex items-center justify-center p-4 cursor-pointer select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={toggleHudMode}
      title="Click to toggle AI Vision Mode"
    >
      {/* 3D Perspective Container */}
      <motion.div
        animate={{
          rotateY: tilt.x,
          rotateX: tilt.y,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
        className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center"
      >
        {/* Outer Laser Scanner Line */}
        <motion.div
          animate={{ y: [-160, 160, -160] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent z-20 pointer-events-none shadow-[0_0_15px_#00F2FE]"
        />

        {/* Central Core Hologram */}
        <div className="relative w-72 h-72 rounded-full border border-accent/30 flex items-center justify-center bg-gradient-to-br from-surface-card/80 to-surface-dark/90 backdrop-blur-xl shadow-2xl shadow-accent/10">
          {/* Animated concentric rings */}
          <div className="absolute inset-2 rounded-full border border-dashed border-accent/20 animate-spin-slow" />
          <div className="absolute inset-6 rounded-full border border-dotted border-blue-400/25 animate-reverse-spin" style={{ animationDuration: '25s' }} />

          {/* Center Monogram / Neural Hub */}
          <div className="text-center relative z-10">
            <motion.div
              animate={isHovered ? { scale: 1.08 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className="font-display font-extrabold text-6xl tracking-tight gradient-text"
            >
              SLA
            </motion.div>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="font-mono text-xs text-accent/80 tracking-wider">
                {hudMode === 'DETECTION' ? 'YOLOv8 • INFERENCE' : 'AGENTIC • ACTIVE'}
              </span>
            </div>
            <div className="font-mono text-[11px] text-gray-500 mt-1">
              [Confidence: 99.8%]
            </div>
          </div>
        </div>

        {/* Interactive HUD Bounding Box 1: Core Person */}
        <div className="absolute inset-4 border border-accent/40 rounded-xl pointer-events-none transition-all duration-300">
          {/* Corner brackets */}
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-accent" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-accent" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-accent" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-accent" />

          {/* AI Tag Label Top Left */}
          <div className="absolute -top-3 left-4 bg-surface-dark border border-accent/50 px-2 py-0.5 rounded text-[10px] font-mono text-accent flex items-center gap-1 shadow-sm">
            <Crosshair size={10} className="animate-spin" />
            TARGET: SIMON_L_ALEXANDER (0.99)
          </div>

          {/* AI Tag Label Bottom Right */}
          <div className="absolute -bottom-3 right-4 bg-surface-dark border border-blue-400/50 px-2 py-0.5 rounded text-[10px] font-mono text-blue-400 flex items-center gap-1 shadow-sm">
            <Cpu size={10} />
            FULLSTACK_AI_ENGINEER
          </div>
        </div>

        {/* Floating Interactive Skill Nodes */}
        {[
          { label: 'YOLOv8 & TensorRT', pos: '-top-3 -left-6', color: 'border-accent/40 text-accent' },
          { label: 'React.js & Vite', pos: '-top-3 -right-6', color: 'border-blue-400/40 text-blue-400' },
          { label: 'Node.js & MongoDB', pos: '-bottom-3 -left-6', color: 'border-cyan-400/40 text-cyan-400' },
          { label: 'PyTorch & Agentic AI', pos: '-bottom-3 -right-6', color: 'border-purple-400/40 text-purple-400' },
        ].map((node, i) => (
          <motion.div
            key={node.label}
            animate={{
              y: [0, i % 2 === 0 ? -6 : 6, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
            className={`absolute ${node.pos} glass border ${node.color} rounded-lg px-2.5 py-1 text-xs font-mono shadow-lg backdrop-blur-md`}
          >
            {node.label}
          </motion.div>
        ))}

        {/* Live Metrics HUD Pill */}
        <motion.div
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 glass border border-accent/30 rounded-full px-4 py-1.5 flex items-center gap-3 text-[11px] font-mono text-gray-400 whitespace-nowrap shadow-lg"
        >
          <span className="flex items-center gap-1 text-accent">
            <Zap size={11} className="fill-accent" /> 60 FPS
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-500" />
          <span>Latency: 9ms</span>
          <span className="w-1 h-1 rounded-full bg-gray-500" />
          <span className="text-blue-400 flex items-center gap-1">
            <Eye size={11} /> {hudMode}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

