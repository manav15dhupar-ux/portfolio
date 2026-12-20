import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Section 01 — About (Editorial Bento Grid)
 * Reflowed cleanly now that the portrait lives in the Hero arch:
 * - Top: full-width Instrument Serif statement tile
 * - Bottom: dark --ink snapshot tile + full bio tile side-by-side
 */
export function About() {
  const prefersReduced = usePrefersReducedMotion();

  const reveal = (delay = 0) => ({
    initial: prefersReduced ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: prefersReduced ? 0 : 0.68,
      delay: prefersReduced ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  const quickFacts = [
    { label: 'Based in', value: profile.shortLocation },
    { label: 'Graduating', value: profile.education[0].expectedGraduation },
    { label: 'Focus', value: 'ML + MLOps' },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <SectionHeading
        headingId="about-heading"
        number="01"
        title="About"
        italicWord="me"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Tile 1: Full-width editorial statement */}
        <motion.div
          {...reveal(0.04)}
          className="rounded-[28px] bg-card p-8 sm:p-11 lg:col-span-12"
        >
          <p className="max-w-4xl font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-normal leading-[1.06] tracking-[-0.02em] text-ink">
            Second-year CS student building ML systems that{' '}
            <span className="italic text-accent">actually ship.</span>
          </p>
        </motion.div>

        {/* Tile 2: Dark --ink facts tile */}
        <motion.div
          {...reveal(0.1)}
          className="flex flex-col justify-center rounded-[28px] bg-ink p-8 text-bg lg:col-span-4 lg:p-9"
        >
          <dl className="space-y-6">
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-sans text-xs font-medium text-bg/70">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display lining-nums text-[2rem] font-normal leading-none tracking-[-0.015em] text-bg sm:text-[2.25rem]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Tile 3: Full bio tile */}
        <motion.div
          {...reveal(0.14)}
          className="flex flex-col justify-center rounded-[28px] bg-card p-8 sm:p-10 lg:col-span-8"
        >
          <div className="max-w-3xl space-y-4">
            {profile.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'font-sans text-base leading-[1.7] text-ink sm:text-lg'
                    : 'font-sans text-[15px] leading-[1.7] text-ink/85 sm:text-base'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
