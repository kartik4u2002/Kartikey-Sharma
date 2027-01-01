import { Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function ResumeButton({
  variant = 'primary',
  label = 'Download Resume',
  className = '',
  fullWidth = false,
}) {
  const baseClass =
    'inline-flex items-center justify-center gap-2 rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-focus/40';

  const variantClasses = {
    primary: 'bg-brand text-white hover:bg-brand-hover px-4 py-2 text-sm',
    nav: 'bg-brand text-white hover:bg-brand-hover px-3.5 py-1.5 text-sm',
    outline:
      'bg-card text-brand-ink border border-brand-border hover:bg-brand-light px-4 py-2 text-sm',
  };

  return (
    <a
      href={PROFILE.resumeUrl}
      download={PROFILE.resumeDownloadName}
      className={`${baseClass} ${variantClasses[variant] || variantClasses.primary} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
