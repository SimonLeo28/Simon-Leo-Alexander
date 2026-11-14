import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, CornerDownLeft, Sparkles, RefreshCw } from 'lucide-react';

const INITIAL_OUTPUT = [
  { text: '✨ Simon Leo Alexander — AI & Full Stack Dev Console [v2.4]', type: 'highlight' },
  { text: "Type 'help' to see available commands or click the chips below.", type: 'info' },
];

const COMMANDS = {
  help: [
    'Available commands:',
    '  projects    - View highlighted Full Stack & AI projects',
    '  skills      - Inspect core technologies & proficiencies',
    '  ai          - Details on Computer Vision & Agentic AI stack',
    '  about       - Read Simon\'s background & academic stats',
    '  contact     - Display direct contact channels',
    '  matrix      - Toggle animated Matrix digital rain',
    '  clear       - Clear the terminal console',
    '  exit        - Close the AI Terminal',
  ],
  projects: [
    '📁 Highlighted Projects:',
    '  1. AI-Based Pallet & Case Detection [Python, YOLO, TensorRT, Electron]',
    '  2. AI Agricultural Risk Prediction  [Langflow, IBM Granite, Python]',
    '  3. AI Currency Object Detector      [OpenCV, TensorFlow, Streamlit]',
    '  4. KwickStack Developer Platform    [React, Vite, Tailwind CSS, Framer Motion]',
    '  5. Nexora Modern Interactive Web    [React, Component Architecture]',
  ],
  skills: [
    '⚡ Core Technology Matrix:',
    '  • AI & CV   : YOLOv8, TensorRT, OpenCV, TensorFlow, Langflow, IBM Granite',
    '  • Frontend  : React.js, Next.js, Vite, Tailwind CSS, Framer Motion',
    '  • Backend   : Node.js, Express.js, Flask, Python, REST APIs, Microservices',
    '  • Databases : MongoDB, PostgreSQL',
    '  • Tools     : Git/GitHub, Docker, Electron.js, Vercel',
  ],
  ai: [
    '🤖 AI Architecture & Specialization:',
    '  • Object Detection & Tracking : Real-time YOLO inference optimized with TensorRT & PyAV',
    '  • Agentic AI Workflows        : Orchestrating autonomous decision trees with Langflow & LLMs',
    '  • Edge & Desktop Integration  : Packaging low-latency CV pipelines into Electron & Flask',
  ],
  about: [
    '👨‍💻 About Simon Leo Alexander:',
    '  • Degree     : Information Technology (VTU) — CGPA: 8.9 / 10',
    '  • Internship : Saatvik Solutions (Industrial Computer Vision & Object Detection)',
    '  • Leadership : IEEE Webmaster & Hackathon Organizer',
    '  • Location   : Bengaluru, Karnataka, India',
  ],
  contact: [
    '📬 Contact Channels:',
    '  • Email    : simon28.2004@gmail.com',
    '  • LinkedIn : https://linkedin.com/in/simon-leo-alexander-500983332',
    '  • GitHub   : https://github.com/SimonLeo28',
  ],
};

export default function AITerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INITIAL_OUTPUT);
  const [commandIndex, setCommandIndex] = useState(-1);
  const [pastCommands, setPastCommands] = useState([]);
  const [matrixActive, setMatrixActive] = useState(false);

  const inputRef = useRef(null);
  const terminalBodyRef = useRef(null);

  // Keyboard shortcut: Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const handleCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setPastCommands((prev) => [...prev, cmd]);
    setCommandIndex(-1);

    const newHistory = [...history, { text: `> ${cmd}`, type: 'command' }];

    if (cmd === 'clear') {
      setHistory(INITIAL_OUTPUT);
      setInput('');
      return;
    }

    if (cmd === 'exit') {
      setIsOpen(false);
      setInput('');
      return;
    }

    if (cmd === 'matrix') {
      setMatrixActive((prev) => !prev);
      newHistory.push({
        text: matrixActive ? 'Matrix code rain deactivated.' : 'Matrix digital rain initialized! ⚡',
        type: 'highlight',
      });
      setHistory(newHistory);
      setInput('');
      return;
    }

    if (COMMANDS[cmd]) {
      COMMANDS[cmd].forEach((line) => {
        newHistory.push({ text: line, type: 'output' });
      });
    } else {
      newHistory.push({
        text: `Command not found: '${cmd}'. Type 'help' for available commands.`,
        type: 'error',
      });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (pastCommands.length > 0) {
        const nextIdx = commandIndex === -1 ? pastCommands.length - 1 : Math.max(0, commandIndex - 1);
        setCommandIndex(nextIdx);
        setInput(pastCommands[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandIndex !== -1) {
        const nextIdx = commandIndex + 1;
        if (nextIdx < pastCommands.length) {
          setCommandIndex(nextIdx);
          setInput(pastCommands[nextIdx]);
        } else {
          setCommandIndex(-1);
          setInput('');
        }
      }
    }
  };

  return (
    <>
      {/* Floating Launcher Pill Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-surface-card/95 border border-accent/40 text-accent font-mono text-xs shadow-xl shadow-black/30 backdrop-blur-md hover:border-accent hover:shadow-accent/20 transition-all duration-300"
        aria-label="Open AI Terminal"
      >
        <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
        <Terminal size={14} className="text-accent" />
        <span className="hidden sm:inline">AI Terminal</span>
        <span className="px-1.5 py-0.5 rounded bg-accent/10 border border-accent/20 text-[10px] text-gray-400">
          Ctrl+K
        </span>
      </motion.button>

      {/* Terminal Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-2xl h-[460px] flex flex-col rounded-2xl bg-surface-dark border border-accent/30 shadow-2xl overflow-hidden font-mono text-xs text-gray-200"
            >
              {/* Matrix Digital Rain Animation Overlay */}
              {matrixActive && (
                <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden text-cyan-400 select-none">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [-100, 500] }}
                      transition={{ duration: 3 + (i % 4), repeat: Infinity, ease: 'linear', delay: i * 0.2 }}
                      style={{ left: `${i * 8.5}%` }}
                      className="absolute text-[11px] leading-3 whitespace-pre"
                    >
                      01011001 01001111 01001100 01001111 01010010 01000101 01000001 01000011 01010100
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-surface-card border-b border-surface-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer" onClick={() => setIsOpen(false)} />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs text-gray-400 font-medium">simon@alexander-ai:~$</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCommand('clear')}
                    title="Clear Terminal"
                    className="p-1 rounded text-gray-400 hover:text-white transition-colors"
                  >
                    <RefreshCw size={13} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded text-gray-400 hover:text-white transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Terminal Output Body */}
              <div
                ref={terminalBodyRef}
                className="flex-1 p-4 overflow-y-auto space-y-1.5 scrollbar-thin select-text"
              >
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    className={
                      item.type === 'command'
                        ? 'text-accent font-semibold'
                        : item.type === 'highlight'
                        ? 'text-cyan-400 font-medium'
                        : item.type === 'error'
                        ? 'text-rose-400'
                        : 'text-gray-300'
                    }
                  >
                    {item.text}
                  </div>
                ))}
              </div>

              {/* Quick Action Suggestion Chips */}
              <div className="px-4 py-2 bg-surface-card/60 border-t border-surface-border/60 flex flex-wrap gap-1.5">
                <span className="text-[10px] text-gray-500 self-center mr-1">Quick:</span>
                {['projects', 'skills', 'ai', 'about', 'contact', 'matrix'].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleCommand(chip)}
                    className="px-2 py-0.5 rounded text-[11px] bg-accent/10 border border-accent/20 text-accent hover:bg-accent/20 transition-all"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Terminal Input Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-card border-t border-surface-border">
                <span className="text-accent font-bold">&gt;</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (try 'projects', 'ai', or 'help')..."
                  className="flex-1 bg-transparent text-white focus:outline-none placeholder-gray-500 font-mono text-xs"
                />
                <button
                  onClick={() => handleCommand(input)}
                  className="p-1 rounded text-accent hover:text-accent-dim transition-colors"
                  aria-label="Submit command"
                >
                  <CornerDownLeft size={14} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

