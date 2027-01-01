import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

function LeetCodeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3L4.5 10.5C3.1 11.9 3.1 14.1 4.5 15.5L8.5 19.5C9.9 20.9 12.1 20.9 13.5 19.5L16.5 16.5" />
      <path d="M9.5 13H19.5" />
      <path d="M14.5 5.5L9.5 10.5" />
    </svg>
  );
}

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeIcon,
  email: Mail,
};

export function SocialLinks({
  variant = 'icon-row',
  showEmailLabel = false,
  className = '',
}) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {PROFILE.socials.map((social) => {
        const Icon = ICON_MAP[social.id] || Mail;
        const isExternal = social.url.startsWith('http');
        const isEmail = social.id === 'email';

        if (variant === 'boxed') {
          return (
            <a
              key={social.id}
              href={social.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              title={social.label}
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-line bg-card text-ink-primary hover:border-brand-ink hover:text-brand-ink hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-focus/30"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        }

        return (
          <a
            key={social.id}
            href={social.url}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={
              isEmail && showEmailLabel ? PROFILE.email : social.label
            }
            title={social.label}
            className={`inline-flex items-center gap-1.5 rounded border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink-primary hover:border-brand-ink hover:text-brand-ink hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-focus/30 ${
              isEmail && showEmailLabel ? 'max-w-full' : ''
            }`}
          >
            <Icon className="w-4 h-4 shrink-0 text-ink-secondary" />
            {isEmail && showEmailLabel ? (
              <span className="truncate">{PROFILE.email}</span>
            ) : (
              <span className="sr-only">{social.label}</span>
            )}
          </a>
        );
      })}
    </div>
  );
}
