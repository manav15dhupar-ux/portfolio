import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Section 01 — About (Editorial Bento Grid)
 * - Statement tile (serif)
 * - Photo tile (/manav.jpg with warm --soft 10% multiply tint)
 * - Dark --ink facts tile (Based in Pune / Graduating 2029 / Focus ML + MLOps)
 * - Full bio tile
 */
export function About() {
  const prefersReduced = usePrefersReducedMotion();
  const [imgError, setImgError] = useState(false);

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
        {/* Left stacked bento cluster (7 cols) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 lg:col-span-7">
          {/* Tile 1: Large editorial statement */}
          <motion.div
            {...reveal(0.04)}
            className="flex flex-col justify-between gap-8 rounded-[28px] border border-border bg-card p-7 transition-colors duration-300 hover:border-soft sm:col-span-12 sm:p-9"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
                Statement
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-soft"
              />
            </div>

            <p className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
              Second-year CS student building ML systems that{' '}
              <span className="italic text-accent">actually ship.</span>
            </p>
          </motion.div>

          {/* Tile 2: Dark --ink facts tile */}
          <motion.div
            {...reveal(0.1)}
            className="flex flex-col justify-between rounded-[28px] border border-ink bg-ink p-7 text-bg sm:col-span-5"
          >
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-soft">
              Snapshot
            </p>

            <dl className="mt-6 divide-y divide-bg/15">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 first:pt-0 last:pb-0"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-bg/65">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display lining-nums text-[1.75rem] font-normal leading-none tracking-[-0.015em] text-bg">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Tile 3: Full bio tile */}
          <motion.div
            {...reveal(0.14)}
            className="flex flex-col justify-between rounded-[28px] border border-border bg-card p-7 transition-colors duration-300 hover:border-soft sm:col-span-7"
          >
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
              Bio
            </p>
            <div className="mt-5 space-y-3.5">
              {profile.bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-sans text-[14.5px] leading-[1.65] text-ink/90"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Portrait tile with subtle warm --soft multiply tint */}
        <motion.figure
          {...reveal(0.08)}
          className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-[var(--shadow-card)] lg:col-span-5"
        >
          <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-[28px] sm:min-h-[460px] lg:min-h-full">
            {!imgError ? (
              <>
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-soft/10 mix-blend-multiply"
                />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-between p-8 text-center">
                <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  <span>Portrait</span>
                  <span>/manav.jpg</span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border border-border bg-soft-pill font-display text-4xl italic text-ink">
                    {profile.monogram}
                  </span>
                  <p className="mt-5 font-sans text-sm font-medium text-ink">
                    {profile.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-accent">
                    Add photo at /public/manav.jpg
                  </p>
                </div>

                <div className="w-full border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                  {profile.location}
                </div>
              </div>
            )}
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
