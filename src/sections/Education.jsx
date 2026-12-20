import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const CURRENTLY_LEARNING = ['Classical ML', 'Linux', 'Cloud basics', 'Docker'];

/**
 * Section 03 — Education
 * Two equal-height editorial cards:
 * - Left: current degree & university
 * - Right: "Currently learning" card in the same style
 */
export function Education() {
  const prefersReduced = usePrefersReducedMotion();
  const entry = profile.education[0];

  const reveal = (delay = 0) => ({
    initial: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: prefersReduced ? 0 : 0.72,
      delay: prefersReduced ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <SectionHeading
        headingId="education-heading"
        number="03"
        title="Education"
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Left: Education card */}
        <motion.article
          {...reveal(0.04)}
          className="flex h-full flex-col justify-between gap-8 rounded-[28px] border border-border bg-card p-7 transition-colors duration-300 hover:border-soft sm:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
              Expected Graduation
            </p>
            <span className="inline-flex items-center rounded-full border border-border bg-soft-pill px-3.5 py-1 font-mono text-[11px] font-medium text-ink">
              {entry.location}
            </span>
          </div>

          <div>
            <p className="font-display lining-nums text-[clamp(2.5rem,4vw,3.4rem)] font-normal leading-none tracking-[-0.02em] text-ink">
              {entry.expectedGraduation}
            </p>
            <h3 className="mt-4 font-sans text-xl font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[1.4rem]">
              {entry.degree}
            </h3>
            <p className="mt-2 font-sans text-base text-ink/85">
              {entry.institution}
            </p>
          </div>
        </motion.article>

        {/* Right: Currently learning card */}
        <motion.article
          {...reveal(0.1)}
          className="flex h-full flex-col justify-between gap-8 rounded-[28px] border border-border bg-card p-7 transition-colors duration-300 hover:border-soft sm:p-9"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
              Currently learning
            </p>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-soft" />
          </div>

          <div>
            <h3 className="font-display text-[clamp(2rem,3.4vw,2.7rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
              Building depth <span className="italic text-accent">right now.</span>
            </h3>

            <ul
              aria-label="Topics currently learning"
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {CURRENTLY_LEARNING.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-border bg-soft-pill px-4 py-1.5 font-mono text-xs font-medium text-ink transition-colors duration-300 hover:border-soft hover:bg-soft-hover"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
