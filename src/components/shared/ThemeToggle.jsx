import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggle({ size = 'md' }) {
  const { isDark, toggleTheme } = useTheme();
  const sizeClass = size === 'sm' ? 'w-10 h-10' : 'w-9 h-9';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center justify-center rounded border border-line bg-card text-ink-primary hover:border-brand-ink hover:text-brand-ink hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-focus/30 shrink-0 ${sizeClass}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
