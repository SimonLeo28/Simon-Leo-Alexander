import { Github, Linkedin, Mail, Code2, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-surface-border bg-gray-50 dark:bg-surface-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
              <Code2 size={14} className="text-surface-dark" />
            </div>
            <span className="gradient-text">Simon Leo Alexander</span>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: Github,   href: 'https://github.com/SimonLeo28',                             label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/simon-leo-alexander-500983332',     label: 'LinkedIn' },
              { icon: Mail,     href: 'mailto:simon28.2004@gmail.com',                             label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 dark:border-surface-border text-gray-500 dark:text-gray-400 hover:text-accent hover:border-accent/50 transition-all"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-1.5">
            Built with <Heart size={12} className="text-accent" /> · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
