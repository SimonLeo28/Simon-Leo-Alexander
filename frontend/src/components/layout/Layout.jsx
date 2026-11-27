import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import Sidebar from './Sidebar';
import NeuralBackground from '../effects/NeuralBackground';
import CursorGlow from '../effects/CursorGlow';
import AITerminal from '../effects/AITerminal';

export default function Layout({ children }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white dark:bg-surface-dark">
      {/* Interactive Neural Particles Canvas */}
      <NeuralBackground />

      {/* Ambient Cursor Glow Follower */}
      <CursorGlow />

      {/* Left Sidebar Navigation */}
      <Sidebar desktopOpen={sidebarOpen} />

      <button
        type="button"
        onClick={() => setSidebarOpen((open) => !open)}
        className={`fixed top-4 z-[70] hidden h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-gray-700 shadow-sm transition-all duration-300 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:flex dark:border-surface-border dark:bg-surface-dark dark:text-gray-200 ${sidebarOpen ? 'left-[276px]' : 'left-4'}`}
        aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
        title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
      >
        {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
        <span className="text-xs font-medium">{sidebarOpen ? 'Hide' : 'Menu'}</span>
      </button>

      {/* Main Content Area */}
      <main className={`relative z-10 min-h-screen transition-[margin] duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
        {children}
      </main>

      {/* Interactive AI Terminal (Ctrl+K) */}
      <AITerminal />
    </div>
  );
}
