import { Brain, Calendar, Cpu, ExternalLink, Github, Layers, Volume2 } from 'lucide-react';
import { SkillBadge } from './SkillBadge';

const PROJECT_ICONS = {
  layers: Layers,
  volume: Volume2,
  cpu: Cpu,
  calendar: Calendar,
  brain: Brain,
};

function ProjectActions({ project, compact }) {
  const hasAnyLink = Boolean(project.githubUrl || project.liveUrl);

  return (
    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          title="View GitHub Repository"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-line bg-card text-xs font-medium text-ink-primary hover:border-brand-ink hover:text-brand-ink transition-colors"
        >
          <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      ) : null}

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live site`}
          title="Open Live Site"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-brand-border bg-brand-light text-xs font-medium text-brand-ink hover:bg-brand hover:text-white transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{compact ? 'Live Site' : 'Live'}</span>
        </a>
      ) : null}

      {!hasAnyLink ? (
        <span
          title="Repository link will be added soon"
          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-line bg-subtle text-[11px] font-medium text-ink-muted cursor-default select-none whitespace-nowrap"
        >
          <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Repo Soon</span>
        </span>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project, compact = false, eager = false }) {
  const Icon = PROJECT_ICONS[project.iconKey] || Layers;

  return (
    <article className="bg-card border border-line rounded-md shadow-card hover:shadow-card-hover transition-shadow overflow-hidden flex flex-col h-full">
      {project.image ? (
        <div className="border-b border-line bg-[#F8FAFC] overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} architecture preview`}
            width={640}
            height={240}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full aspect-[8/3] object-contain block"
          />
        </div>
      ) : null}

      <div className={`${compact ? 'p-3.5' : 'p-5'} flex flex-col flex-1`}>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded border border-brand-border bg-brand-light text-brand-ink shrink-0">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </span>
            <h3 className="text-[15px] font-semibold text-ink-primary leading-snug break-words min-w-0 pt-0.5">
              {project.title}
            </h3>
          </div>

          {!compact ? <ProjectActions project={project} compact={false} /> : null}
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <SkillBadge key={tech} label={tech} size={compact ? 'sm' : 'md'} />
          ))}
        </div>

        {compact ? (
          <div className="mt-3 pt-2.5 border-t border-line flex items-center justify-between gap-2">
            <ProjectActions project={project} compact />
          </div>
        ) : null}
      </div>
    </article>
  );
}
