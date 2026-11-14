import Navbar from './Navbar';
import Footer from './Footer';
import NeuralBackground from '../effects/NeuralBackground';
import CursorGlow from '../effects/CursorGlow';
import AITerminal from '../effects/AITerminal';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Interactive Neural Particles Canvas */}
      <NeuralBackground />

      {/* Ambient Cursor Glow Follower */}
      <CursorGlow />

      {/* Main Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">{children}</main>

      {/* Interactive AI Terminal (Ctrl+K) */}
      <AITerminal />

      {/* Footer */}
      <Footer />
    </div>
  );
}
