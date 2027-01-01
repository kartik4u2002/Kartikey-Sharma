import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience';
import { SectionHeading } from '../shared/SectionHeading';

export function DesktopExperience() {
  return (
    <section id="experience" aria-label="Professional Experience">
      <div className="bg-card border border-line rounded-md shadow-card p-6">
        <SectionHeading icon={Briefcase} title="Experience" />

        <div className="relative pl-5 space-y-6">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-line"
          />

          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-5 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-card ${
                  exp.isCurrent ? 'bg-brand-ink ring-2 ring-brand/25' : 'bg-ink-muted'
                }`}
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-ink-primary">
                  {exp.position}
                </h3>
                <span className="text-xs font-medium text-ink-secondary bg-subtle border border-line rounded px-2 py-0.5">
                  {exp.duration}
                </span>
              </div>

              <p className="text-sm font-medium text-brand-ink mt-0.5">
                {exp.company}
              </p>

              <ul className="mt-2.5 space-y-1.5 text-sm text-ink-secondary list-disc pl-4 leading-relaxed">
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
