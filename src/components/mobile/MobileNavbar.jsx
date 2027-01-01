import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { ResumeButton } from '../shared/ResumeButton';
import { ThemeToggle } from '../shared/ThemeToggle';

export function MobileNavbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-line">
      <div className="px-3.5 h-14 flex items-center justify-between gap-2">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex items-center gap-2 min-w-0 focus:outline-none focus:ring-2 focus:ring-focus/30 rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-brand text-white text-xs font-bold shrink-0">
            {PROFILE.initials}
          </span>
          <span className="text-sm font-semibold text-ink-primary truncate">
            {PROFILE.name}
          </span>
        </a>

        <div className="flex items-center gap-1.5 shrink-0">
          <ThemeToggle size="sm" />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-11 h-11 -mr-1.5 rounded text-ink-primary hover:bg-subtle focus:outline-none focus:ring-2 focus:ring-focus/30"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-line bg-card"
          >
            <div className="px-3.5 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-light text-brand-ink'
                        : 'text-ink-primary hover:bg-subtle'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-ink" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}

              <div className="pt-2 border-t border-line">
                <ResumeButton
                  variant="primary"
                  label="Download Resume"
                  fullWidth
                  className="py-2.5"
                />
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
