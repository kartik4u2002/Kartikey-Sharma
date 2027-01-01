import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { InstitutionBadge } from '../shared/InstitutionBadge';
import { SectionHeading } from '../shared/SectionHeading';

export function MobileEducation() {
  return (
    <section id="education" aria-label="Education">
      <div className="bg-card border border-line rounded-md shadow-card p-4">
        <SectionHeading icon={GraduationCap} title="Education" />

        <div className="space-y-3">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="flex items-start gap-3 p-3 rounded border border-line bg-subtle"
            >
              <InstitutionBadge code={edu.badgeText} color={edu.badgeColor} size="sm" />
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold text-ink-primary leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-[11px] text-ink-secondary mt-0.5">
                  {edu.institution}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-[11px] text-ink-muted">
                  <span>{edu.duration}</span>
                  <span>·</span>
                  <span className="font-semibold text-ink-primary">{edu.score}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
