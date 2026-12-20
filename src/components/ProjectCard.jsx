import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/**
 * Editorial project card matching the uploaded reference structure:
 * - Rounded 24px --card surface, hairline border, soft shadow
 * - Normal system cursor everywhere (no custom cursor / floating label)
 * - Hover lift, --soft border glow, and faint ghost watermark sliding subtly
 * - Ghost number (01–04) positioned above the divider so it never overlaps pills
 */
export function ProjectCard({ project, index, total }) {
  const prefersReduced = usePrefersReducedMotion();

  const paddedId = String(project.id).padStart(2, '0');
  const isRightColumn = index % 2 === 1;
  const hasConnectorBelow = index + 2 < total;

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReduced ? 0 : 0.72,
        delay: prefersReduced ? 0 : isRightColumn ? 0.12 : 0.04,
        ease: EASE_EDITORIAL,
      }}
      className={`relative flex flex-col ${isRightColumn ? 'md:mt-16' : ''}`}
    >
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-soft hover:shadow-[0_24px_52px_-26px_rgba(216,163,123,0.48)] sm:p-8">
        {/* Upper content area — ghost watermark sits bottom-right of THIS zone, strictly above the divider */}
        <div className="relative flex flex-1 flex-col pb-7">
          {/* Top metadata row */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] tracking-[0.04em] text-ink/65">
              {paddedId} // {project.category}, {project.domain}
            </p>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors duration-300 hover:border-accent hover:bg-soft-pill hover:text-accent"
                >
                  <GitHubIcon />
                </a>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-soft-pill px-3.5 py-1.5 font-sans text-xs font-medium text-ink transition-colors duration-300 hover:border-accent hover:bg-soft-hover"
                >
                  {project.liveLabel === 'Demo' && (
                    <span aria-hidden="true" className="text-[10px]">
                      ▸
                    </span>
                  )}
                  <span>{project.liveLabel || 'Live'}</span>
                  <span aria-hidden="true" className="font-mono text-[11px]">
                    ↗
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-center rounded-full border border-border bg-soft-pill px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink">
                  {project.badge}
                </span>
              )}
            </div>
          </div>

          {/* Title & subtitle */}
          <div className="relative z-10 mt-6">
            <h3 className="font-sans text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.6rem]">
              {project.title}
            </h3>
            <p className="mt-1.5 font-mono text-[11px] leading-snug text-ink/65">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="relative z-10 mt-5 font-sans text-[14.5px] leading-[1.68] text-ink/85 sm:text-[15px]">
            {project.description}
          </p>

          {/* Highlight chip pushed cleanly toward the bottom of the upper zone */}
          <div className="relative z-10 mt-auto pt-6 pr-20 sm:pr-24">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-soft-pill px-3 py-1.5 font-mono text-[11px] font-medium text-ink">
              <span aria-hidden="true" className="text-accent">
                ★
              </span>
              <span>{project.highlight}</span>
            </span>
          </div>

          {/* Faint ghost watermark anchored bottom-right ABOVE the divider */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 right-0 z-0 select-none font-sans text-[4.4rem] font-bold leading-none tracking-[-0.05em] text-ink/[0.07] transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1 sm:text-[5.25rem]"
          >
            {paddedId}
          </span>
        </div>

        {/* Hairline divider & tech-stack pills (always completely clear of watermark) */}
        <div className="relative z-10 border-t border-border pt-5">
          <ul
            aria-label={`${project.title} tech stack`}
            className="flex flex-wrap gap-2"
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-bg/35 px-2.5 py-1 font-mono text-[11px] text-ink/85"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* Thin vertical connector line between stacked row cards on desktop */}
      {hasConnectorBelow && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden h-12 w-px self-center bg-border md:block"
        />
      )}
    </motion.div>
  );
}
