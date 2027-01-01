import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { InstitutionBadge } from '../shared/InstitutionBadge';
import { SectionHeading } from '../shared/SectionHeading';

export function DesktopEducation() {
  return (
    <section id="education" aria-label="Education">
      <div className="bg-card border border-line rounded-md shadow-card p-6">
        <SectionHeading icon={GraduationCap} title="Education" />

        <div className="space-y-4">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="flex items-start gap-3.5 p-3.5 rounded border border-line bg-subtle"
            >
              <InstitutionBadge code={edu.badgeText} color={edu.badgeColor} />
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-ink-primary leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-xs font-medium text-ink-secondary mt-0.5">
                  {edu.institution} · {edu.duration}
                </p>
                <p className="text-xs font-semibold text-ink-primary mt-1">
                  {edu.score}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
