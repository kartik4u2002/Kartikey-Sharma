import { FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../shared/ProjectCard';
import { SectionHeading } from '../shared/SectionHeading';

export function MobileProjects() {
  return (
    <section id="projects" aria-label="Projects">
      <div className="bg-card border border-line rounded-md shadow-card p-4">
        <SectionHeading icon={FolderGit2} title="Projects" />

        <div className="space-y-3.5">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
