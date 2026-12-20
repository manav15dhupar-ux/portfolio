import { marqueeSkills } from '../data/skills';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

function StarGlyph() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-accent"
      fill="currentColor"
    >
      <path d="M8 0.5 9.6 6.4 15.5 8 9.6 9.6 8 15.5 6.4 9.6 0.5 8 6.4 6.4 8 0.5Z" />
    </svg>
  );
}

/**
 * Slow infinite horizontal skills marquee between Hero and About.
 * Alternates large Cormorant Garamond words with crisp JetBrains Mono labels.
 * Pauses on hover and renders statically when prefers-reduced-motion is enabled.
 */
export function SkillsMarquee() {
  const prefersReduced = usePrefersReducedMotion();

  const renderItems = (prefix) =>
    marqueeSkills.map((skill, idx) => {
      const isSerif = idx % 2 === 0;
      return (
        <span key={`${prefix}-${skill}`} className="inline-flex items-center gap-7 pr-7 sm:gap-10 sm:pr-10">
          <span
            className={
              isSerif
                ? 'whitespace-nowrap font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal italic leading-none tracking-[-0.015em] text-ink'
                : 'whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink/85 sm:text-sm'
            }
          >
            {skill}
          </span>
          <StarGlyph />
        </span>
      );
    });

  return (
    <section
      aria-label="Skills and tools ticker"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-border bg-card/60 py-6 sm:py-8"
    >
      {prefersReduced ? (
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-4 px-5 sm:px-8 lg:px-12">
          {marqueeSkills.map((skill, idx) => (
            <span key={skill} className="inline-flex items-center gap-4">
              <span
                className={
                  idx % 2 === 0
                    ? 'font-display text-2xl italic text-ink'
                    : 'font-mono text-xs uppercase tracking-[0.14em] text-ink/85'
                }
              >
                {skill}
              </span>
              {idx < marqueeSkills.length - 1 && <StarGlyph />}
            </span>
          ))}
        </div>
      ) : (
        <div className="marquee-track items-center" aria-hidden="false">
          <div className="flex shrink-0 items-center">{renderItems('a')}</div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {renderItems('b')}
          </div>
        </div>
      )}
    </section>
  );
}
