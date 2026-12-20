import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Section 03 — Education
 * Clean editorial presentation (no certifications UI or placeholders).
 */
export function Education() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-[1440px] border-t border-border px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <SectionHeading
        headingId="education-heading"
        number="03"
        title="Education"
      />

      <div className="divide-y divide-border border-y border-border">
        {profile.education.map((entry, idx) => (
          <motion.article
            key={entry.institution}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReduced ? 0 : 0.72,
              delay: prefersReduced ? 0 : idx * 0.08,
              ease: EASE_EDITORIAL,
            }}
            className="grid grid-cols-1 gap-6 py-9 sm:py-11 lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            {/* Left: Expected graduation */}
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Expected Graduation
              </p>
              <p className="mt-1.5 font-sans text-2xl font-medium tracking-[-0.02em] text-ink">
                {entry.expectedGraduation}
              </p>
            </div>

            {/* Middle: Degree & Institution */}
            <div className="lg:col-span-6">
              <h3 className="font-sans text-xl font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[1.4rem]">
                {entry.degree}
              </h3>
              <p className="mt-2 font-sans text-base text-ink/85">
                {entry.institution}
              </p>
            </div>

            {/* Right: Location pill */}
            <div className="lg:col-span-3 lg:justify-self-end">
              <span className="inline-flex items-center rounded-full border border-border bg-soft-pill px-4 py-1.5 font-mono text-[11px] font-medium text-ink">
                {entry.location}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
