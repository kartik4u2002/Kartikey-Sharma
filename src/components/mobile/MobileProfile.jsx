import { BadgeCheck, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { InstitutionBadge } from '../shared/InstitutionBadge';
import { ResumeButton } from '../shared/ResumeButton';
import { SocialLinks } from '../shared/SocialLinks';
import { MobileJourneyBanner } from './MobileJourneyBanner';

export function MobileProfile() {
  return (
    <section id="home" aria-label="Profile overview">
      <div className="bg-card border border-line rounded-md shadow-card overflow-hidden">
        <MobileJourneyBanner />

        <div className="px-4 pb-4">
          <div className="relative z-20 flex justify-center -mt-12 mb-3">
            <picture>
              <source srcSet={PROFILE.avatarWebp} type="image/webp" />
              <img
                src={PROFILE.avatar}
                alt={`${PROFILE.name}, Software Engineer and Python Developer`}
                width={96}
                height={96}
                fetchpriority="high"
                decoding="async"
                className="w-24 h-24 rounded-full object-cover border-4 border-card bg-card shadow-sm"
              />
            </picture>
          </div>

          <div className="flex items-center gap-1.5">
            <h1 className="text-xl font-bold text-ink-primary tracking-tight">
              {PROFILE.name}
            </h1>
            {PROFILE.verified ? (
              <BadgeCheck
                className="w-4 h-4 text-brand-ink shrink-0"
                aria-label="Verified profile"
              />
            ) : null}
          </div>

          <p className="mt-1 text-xs font-medium text-ink-secondary leading-relaxed">
            {PROFILE.headline}
          </p>

          <div className="mt-2.5 space-y-1.5 text-[13px] text-ink-primary leading-relaxed">
            {PROFILE.summary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
            <MapPin className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-3">
            <SocialLinks variant="boxed" />
          </div>

          <div className="mt-4 space-y-2">
            <ResumeButton
              variant="primary"
              label="Download Resume"
              fullWidth
              className="min-h-[44px]"
            />
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] rounded border border-brand-border bg-card px-4 py-2 text-sm font-medium text-brand-ink hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-focus/30"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-4 pt-3 border-t border-line grid grid-cols-1 gap-2.5">
            {PROFILE.highlights.map((item) => (
              <div key={item.id} className="flex items-center gap-2.5">
                <InstitutionBadge code={item.badge} size="sm" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-primary truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-ink-secondary truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
