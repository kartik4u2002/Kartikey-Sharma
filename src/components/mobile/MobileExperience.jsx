import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience';
import { SectionHeading } from '../shared/SectionHeading';

export function MobileExperience() {
  return (
    <section id="experience" aria-label="Professional Experience">
      <div className="bg-card border border-line rounded-md shadow-card p-4">
        <SectionHeading icon={Briefcase} title="Experience" />

        <div className="relative pl-4 space-y-5">
          <div
            aria-hidden="true"
            className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-line"
          />

          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full border-2 border-card ${
                  exp.isCurrent ? 'bg-brand-ink ring-2 ring-brand/25' : 'bg-ink-muted'
                }`}
              />

              <h3 className="text-sm font-semibold text-ink-primary leading-snug">
                {exp.position}
              </h3>
              <p className="text-xs font-medium text-brand-ink mt-0.5">{exp.company}</p>
              <p className="text-[11px] font-medium text-ink-muted mt-0.5">
                {exp.duration}
              </p>

              <ul className="mt-2 space-y-1.5 text-xs text-ink-secondary list-disc pl-4 leading-relaxed">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
