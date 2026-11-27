import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Award, BriefcaseBusiness, Contact, FolderKanban,
  Home, Menu, Moon, Sun, PanelLeftClose, PanelLeftOpen, UserRound, Wrench, X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'About', to: '/about', icon: UserRound },
  { label: 'Skills', to: '/skills', icon: Wrench },
  { label: 'Experience', to: '/experience', icon: BriefcaseBusiness },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Certifications', to: '/certifications', icon: Award },
  { label: 'Contact', to: '/contact', icon: Contact },
];

export default function Sidebar({ desktopOpen = true, onToggleDesktop }) {
  const { isDark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const closeMobile = () => setMobileOpen(false);

  const navigation = (
    <>
      <NavLink
        to="/"
        onClick={closeMobile}
        className="mb-8 flex items-center gap-3 rounded-xl px-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label="Go to portfolio home"
      >
        <img src="/logo.png" alt="Simon Leo Alexander logo" className="h-10 w-10 shrink-0 rounded-xl object-contain" />
        <div className="min-w-0 flex-1">
          <div className="truncate font-display text-sm font-bold leading-tight text-gray-900 dark:text-white">
            Simon Leo Alexander
          </div>
          <div className="mt-1 truncate text-[9px] font-mono font-bold uppercase tracking-[0.12em] text-gray-500 dark:text-gray-400">
            AI &amp; FULL STACK DEVELOPER
          </div>
        </div>
      </NavLink>

      <nav className="flex-1 space-y-1" aria-label="Primary navigation">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              onClick={closeMobile}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                active
                  ? 'bg-accent/12 text-accent'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              {active && <motion.span layoutId="sidebar-active" className="absolute -left-3 h-7 w-1 rounded-r-full bg-accent" />}
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-gray-200 pt-5 dark:border-surface-border">
        <button
          type="button"
          onClick={toggle}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-gray-400 dark:hover:bg-white/5"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-20 hidden w-64 flex-col overflow-hidden border-r border-gray-200/70 bg-white/75 px-4 py-6 backdrop-blur-md md:flex dark:border-surface-border/80 dark:bg-surface-dark/75 ${desktopOpen ? '' : '!hidden'}`}>
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="relative z-10 flex h-full flex-col">
          {navigation}
          {onToggleDesktop && (
            <button
              type="button"
              onClick={(event) => { event.preventDefault(); event.stopPropagation(); onToggleDesktop(); }}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200/80 text-gray-500 transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:flex dark:border-surface-border/80 dark:text-gray-400"
              aria-label="Hide sidebar"
              title="Hide sidebar"
            >
              <PanelLeftClose size={15} />
            </button>
          )}
        </div>
      </aside>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white/90 text-gray-700 shadow-lg backdrop-blur-md md:hidden dark:border-surface-border dark:bg-surface-card dark:text-gray-200"
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 md:hidden"
              onClick={closeMobile}
              aria-label="Close navigation overlay"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="fixed inset-y-0 left-0 z-[60] flex w-[280px] flex-col overflow-hidden border-r border-gray-200/70 bg-white/85 px-4 py-5 shadow-2xl backdrop-blur-md md:hidden dark:border-surface-border/80 dark:bg-surface-dark/85"
            >
              <button
                type="button"
                onClick={closeMobile}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-surface-border"
                aria-label="Close navigation"
              >
                <X size={18} />
              </button>
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
              <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />
              <div className="relative z-10 flex h-full flex-col">
                {navigation}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
