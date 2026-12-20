import { useState } from 'react';
import { motion, useTransform } from 'framer-motion';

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
 * Sticky-stacking project card for the dark --ink Projects band:
 * - --bg fill, 28px radius, crisp hairline border
 * - Top browser-frame screenshot (three small dots, URL bar, object-cover image)
 * - Exact metadata, GitHub circle, Live/badge pill, title/subtitle, description,
 *   star highlight chip, faint ghost watermark strictly ABOVE divider, stack pills
 * - System cursor only everywhere
 */
export function ProjectCard({
  project,
  index,
  total,
  enableStacking,
  scale,
}) {
  const [imgError, setImgError] = useState(false);
  const paddedId = String(project.id).padStart(2, '0');

  return (
    <div
      className={
        enableStacking
          ? `sticky ${index < total - 1 ? 'mb-[10vh]' : ''}`
          : ''
      }
      style={
        enableStacking
          ? { top: `calc(5rem + ${index * 16}px)`, zIndex: index + 1 }
          : undefined
      }
    >
      <motion.article
        style={enableStacking && scale ? { scale, transformOrigin: 'top center' } : undefined}
        className="group relative mx-auto max-w-[1120px] overflow-hidden rounded-[28px] border border-bg/20 bg-bg text-ink shadow-[0_32px_70px_-34px_rgba(20,28,31,0.68)] transition-colors duration-300 hover:border-soft will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Top / Full-width Browser-Frame Screenshot */}
          <div className="border-b border-border bg-card lg:col-span-12">
            {/* Browser chrome */}
            <div className="flex h-8 items-center justify-between gap-3 border-b border-border px-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-accent/55" />
                <span className="h-2.5 w-2.5 rounded-full bg-soft" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
              </div>

              <span className="truncate font-mono text-[10px] tracking-[0.06em] text-ink/60">
                {project.previewUrl || project.title.toLowerCase()}
              </span>

              <span className="w-10 text-right font-mono text-[10px] text-accent">
                {paddedId}
              </span>
            </div>

            {/* Screenshot container */}
            <div className="relative h-[190px] w-full overflow-hidden bg-card sm:h-[230px] lg:h-[250px] xl:h-[275px]">
              {!imgError && project.image ? (
                <picture className="block h-full w-full">
                  <source srcSet={project.image} type="image/webp" />
                  <img
                    src={project.imageFallback}
                    alt={`${project.title} preview screenshot`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </picture>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <span className="font-display text-3xl italic text-ink/70">
                    {project.title}
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    Screenshot placeholder · {project.image}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Card Content Body */}
          <div className="relative flex flex-col p-5 sm:p-7 lg:col-span-12 lg:p-8">
            {/* Upper content area — ghost watermark sits bottom-right strictly ABOVE divider */}
            <div className="relative pb-6">
              {/* Top metadata row */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] tracking-[0.04em] text-accent">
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

              {/* Title & Description layout */}
              <div className="relative z-10 mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-8">
                <div className="lg:col-span-4">
                  <h3 className="font-sans text-[1.4rem] font-bold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.58rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] leading-snug text-ink/65">
                    {project.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="font-sans text-[14px] leading-[1.65] text-ink/85 sm:text-[14.5px]">
                    {project.description}
                  </p>

                  <div className="mt-4 pr-20 sm:pr-24">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-soft-pill px-3 py-1.5 font-mono text-[11px] font-medium text-ink">
                      <span aria-hidden="true" className="text-accent">
                        ★
                      </span>
                      <span>{project.highlight}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Very faint ghost watermark anchored bottom-right strictly ABOVE divider */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-0 z-0 select-none font-sans lining-nums text-[4rem] font-bold leading-none tracking-[-0.05em] text-ink/[0.06] sm:text-[5rem]"
              >
                {paddedId}
              </span>
            </div>

            {/* Thin divider + stack pills (completely clear of watermark) */}
            <div className="relative z-10 border-t border-border pt-4">
              <ul
                aria-label={`${project.title} tech stack`}
                className="flex flex-wrap gap-2"
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-ink/85 transition-colors duration-300 hover:border-soft hover:bg-soft-pill"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function StackedProjectCard({ project, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <ProjectCard
      project={project}
      index={index}
      total={total}
      enableStacking
      scale={scale}
    />
  );
}
