import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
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
      <Sidebar desktopOpen={sidebarOpen} onToggleDesktop={() => setSidebarOpen((open) => !open)} />

      {/* Main Content Area */}
      <main className={`relative z-10 min-h-screen transition-[margin] duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
        {children}
      </main>

      {/* Interactive AI Terminal (Ctrl+K) */}
      <AITerminal />

      {/* Restore sidebar control */}
      {!sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="fixed left-4 top-4 z-[70] hidden h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white/90 px-3 text-gray-700 shadow-sm backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:flex dark:border-surface-border dark:bg-surface-dark/90 dark:text-gray-200"
          aria-label="Show sidebar"
          title="Show sidebar"
        >
          <Menu size={18} />
          <span className="text-xs font-medium">Menu</span>
        </button>
      )}
    </div>
  );
}
