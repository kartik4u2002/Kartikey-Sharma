import { BadgeCheck, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { InstitutionBadge } from '../shared/InstitutionBadge';
import { ResumeButton } from '../shared/ResumeButton';
import { SocialLinks } from '../shared/SocialLinks';
import { DesktopJourneyBanner } from './DesktopJourneyBanner';

export function DesktopProfile({ isTablet = false }) {
  return (
    <section id="home" aria-label="Profile overview">
      <div className="bg-card border border-line rounded-md shadow-card overflow-hidden animate-fadeIn">
        <DesktopJourneyBanner isTablet={isTablet} />

        <div className="px-6 pb-6">
          <div className="relative z-20 flex items-end justify-between -mt-16 lg:-mt-[72px] mb-3 pointer-events-none">
            <picture>
              <source srcSet={PROFILE.avatarWebp} type="image/webp" />
              <img
                src={PROFILE.avatar}
                alt={`${PROFILE.name}, Software Engineer and Python Developer`}
                width={144}
                height={144}
                fetchpriority="high"
                decoding="async"
                className="w-32 h-32 lg:w-36 lg:h-36 rounded-full object-cover border-4 border-card bg-card shadow-sm pointer-events-auto"
              />
            </picture>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
                  {PROFILE.name}
                </h1>
                {PROFILE.verified ? (
                  <BadgeCheck
                    className="w-5 h-5 text-brand-ink shrink-0"
                    aria-label="Verified profile"
                  />
                ) : null}
              </div>

              <p className="mt-1 text-sm font-medium text-ink-secondary leading-snug">
                {PROFILE.headline}
              </p>

              <div className="mt-3 space-y-1.5 text-sm text-ink-primary leading-relaxed max-w-3xl">
                {PROFILE.summary.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                  <MapPin className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </span>

                <SocialLinks showEmailLabel />
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-6 flex flex-col gap-4">
              <div className="space-y-3">
                {PROFILE.highlights.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <InstitutionBadge code={item.badge} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink-primary truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-ink-secondary truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <ResumeButton variant="primary" label="Download Resume" fullWidth />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 w-full rounded border border-brand-border bg-card px-4 py-2 text-sm font-medium text-brand-ink hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-focus/30"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
