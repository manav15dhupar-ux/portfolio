import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Section 01 — About
 * Asymmetric editorial spread: graceful photo frame (with fallback until /public/manav.jpg exists),
 * exact bio paragraphs, and skills strictly grouped by ML / MLOps / Tools.
 */
export function About() {
  const prefersReduced = usePrefersReducedMotion();
  const [imgError, setImgError] = useState(false);

  const reveal = (delay = 0) => ({
    initial: prefersReduced ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: prefersReduced ? 0 : 0.72, delay: prefersReduced ? 0 : delay, ease: EASE_EDITORIAL },
  });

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

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial portrait placeholder / photo */}
        <motion.div {...reveal(0.05)} className="lg:col-span-5">
          <figure className="relative overflow-hidden rounded-[24px] border border-border bg-card shadow-[var(--shadow-card)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {!imgError ? (
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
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
          </figure>
        </motion.div>

        {/* Right: Bio + Grouped Skills */}
        <div className="flex flex-col justify-start gap-8 lg:col-span-7">
          <motion.div {...reveal(0.12)} className="space-y-5">
            {profile.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'font-sans text-lg leading-[1.65] text-ink sm:text-[1.22rem]'
                    : 'font-sans text-base leading-[1.7] text-ink/85 sm:text-[1.04rem]'
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Skills grouped by ML / MLOps / Tools */}
          <motion.div {...reveal(0.18)} className="border-t border-border pt-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                Stack &amp; Skills
              </h3>
              <span className="font-mono text-[11px] text-ink/60">
                ML · MLOps · Tools
              </span>
            </div>

            <div className="divide-y divide-border">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="grid grid-cols-1 gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-start sm:gap-6"
                >
                  <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink sm:col-span-3 sm:pt-1">
                    {group.title}
                  </h4>

                  <ul
                    aria-label={`${group.title} skills`}
                    className="flex flex-wrap gap-2 sm:col-span-9"
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-ink transition-colors duration-300 hover:border-soft hover:bg-soft-pill"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
