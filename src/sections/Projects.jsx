import { projects } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

/**
 * Section 02 — Projects
 * Staggered 2-column grid on desktop with vertical connector lines between rows.
 * Renders strictly from src/data/projects.js.
 */
export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1440px] border-t border-border px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <SectionHeading
        headingId="projects-heading"
        number="02"
        title="Selected"
        italicWord="projects"
        description="Applied tools and prototypes built end-to-end — focused on transparent logic, clean architecture, and shipping working software."
      />

      <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-0 lg:gap-x-10">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>
    </section>
  );
}
