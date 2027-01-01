import { ArrowRight, FolderGit2 } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../shared/ProjectCard';
import { SectionHeading } from '../shared/SectionHeading';

export function DesktopProjects() {
  return (
    <section id="projects" aria-labelledby="desktop-projects-heading">
      <div className="bg-card border border-line rounded-md shadow-card p-6">
        <SectionHeading
          icon={FolderGit2}
          title="Featured Projects"
          rightSlot={
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline"
            >
              <span>Discuss a project</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          }
        />

        <div
          id="desktop-projects-heading"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} eager={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
