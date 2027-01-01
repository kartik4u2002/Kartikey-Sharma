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

export function DesktopSkills() {
  return (
    <section id="skills" aria-label="Technical Skills">
      <div className="bg-card border border-line rounded-md shadow-card p-6">
        <SectionHeading icon={Code2} title="Technical Skills" />

        <div className="space-y-4">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconKey] || Code2;
            return (
              <div
                key={category.id}
                className="pb-3.5 border-b border-line last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon
                    className="w-3.5 h-3.5 text-brand-ink shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-secondary">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill} label={skill} />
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
