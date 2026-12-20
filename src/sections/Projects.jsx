import { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { projects } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard, StackedProjectCard } from '../components/ProjectCard';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

function StackedProjectCards({ stackRef }) {
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return projects.map((project, index) => (
    <StackedProjectCard
      key={project.id}
      project={project}
      index={index}
      total={projects.length}
      progress={scrollYProgress}
    />
  ));
}

/**
 * Section 02 — Projects (Dark --ink band)
 * Sticky stacking cards on desktop (>= 1024px) with subtle scroll-linked scale down.
 * Automatically falls back to a clean normal list on mobile & prefers-reduced-motion.
 */
export function Projects() {
  const prefersReduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const stackRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const enableStacking = isDesktop && !prefersReduced;
  const trackStack = enableStacking && isVisible;

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full bg-ink text-bg"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <SectionHeading
          headingId="projects-heading"
          number="02"
          title="Selected"
          italicWord="projects"
          tone="dark"
          description="Applied tools and prototypes built end-to-end — focused on transparent logic, clean architecture, and shipping working software."
        />

        <div
          ref={stackRef}
          className={
            enableStacking
              ? 'relative pb-12'
              : 'relative flex flex-col gap-8'
          }
        >
          {trackStack ? (
            <StackedProjectCards stackRef={stackRef} />
          ) : (
            projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                total={projects.length}
                enableStacking={enableStacking}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
