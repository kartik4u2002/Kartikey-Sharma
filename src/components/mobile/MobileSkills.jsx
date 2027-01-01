import { Brain, Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SectionHeading } from '../shared/SectionHeading';
import { SkillBadge } from '../shared/SkillBadge';

const CATEGORY_ICONS = {
  code: Code2,
  server: Server,
  layout: Layout,
  database: Database,
  brain: Brain,
  wrench: Wrench,
};

export function MobileSkills() {
  return (
    <section id="skills" aria-label="Technical Skills">
      <div className="bg-card border border-line rounded-md shadow-card p-4">
        <SectionHeading icon={Code2} title="Technical Skills" />

        <div className="space-y-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconKey] || Code2;
            return (
              <div
                key={category.id}
                className="rounded border border-line bg-subtle p-3"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-brand-light text-brand-ink shrink-0">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xs font-semibold text-ink-primary">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill} label={skill} size="sm" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
