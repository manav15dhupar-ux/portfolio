import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { MagneticButton } from '../components/MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Modern editorial Hero:
 * - Right: Arch-shaped portrait (/manav.jpg) on --soft with mix-blend-mode multiply
 * - Left: Giant Instrument Serif "Manav / Dhupar." overlapping the arch's left edge
 * - Directly beneath the name: tagline, "Open to internships" chip, and two CTAs
 * - Mobile: Arch stacks above the name, centered and smaller with zero overlap
 */
export function Hero({ onNavigate }) {
  const prefersReduced = usePrefersReducedMotion();
  const [imgError, setImgError] = useState(false);

  const lineReveal = (delay) => ({
    initial: prefersReduced ? { y: 0, opacity: 1 } : { y: '108%', opacity: 1 },
    animate: { y: 0, opacity: 1 },
    transition: {
      duration: prefersReduced ? 0 : 0.85,
      delay: prefersReduced ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  const fadeUp = (delay) => ({
    initial: prefersReduced ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: {
      duration: prefersReduced ? 0 : 0.72,
      delay: prefersReduced ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative mx-auto max-w-[1440px] px-5 pb-9 pt-5 sm:px-8 sm:pb-12 sm:pt-6 lg:px-12 lg:pb-10 lg:pt-6"
    >
      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Arch Portrait — above name on mobile, right side behind overlapping name on desktop */}
        <motion.div
          {...fadeUp(0.32)}
          className="relative z-0 order-1 mx-auto w-full max-w-[230px] sm:max-w-[270px] lg:order-2 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:ml-auto lg:mr-0 lg:max-w-[490px]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[16px] bg-soft">
            {!imgError ? (
              <picture className="block h-full w-full">
                <source srcSet={profile.photoUrl} type="image/webp" />
                <img
                  src={profile.photoFallbackUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={900}
                  height={812}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="h-full w-full scale-[1.03] object-cover object-top mix-blend-multiply"
                />
              </picture>
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-6xl italic text-ink">
                  {profile.monogram}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Name, Tagline, Status Chip & CTAs — overlaps left edge of arch on desktop */}
        <div className="relative z-10 order-2 flex w-full flex-col items-start lg:order-1 lg:col-span-9 lg:col-start-1 lg:row-start-1 lg:pr-6">
          <h1 className="w-full font-display font-normal text-ink">
            <span className="block overflow-hidden pb-1">
              <motion.span
                {...lineReveal(0.24)}
                className="block text-[clamp(4.2rem,14vw,12rem)] leading-[0.84] tracking-[-0.025em]"
              >
                {profile.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 sm:pl-[8%] lg:pl-[28%]">
              <motion.span
                {...lineReveal(0.36)}
                className="inline-block pr-4 text-[clamp(4.2rem,14vw,12rem)] italic leading-[0.86] tracking-[-0.02em] text-ink"
              >
                {profile.lastName}
                <span
                  aria-hidden="true"
                  className="ml-[-0.01em] not-italic text-[0.72em] text-accent"
                >
                  .
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-6 flex max-w-[30rem] flex-col items-start gap-4 lg:mt-8 lg:pr-8"
          >
            <p
              className="font-sans text-lg font-normal leading-[1.45] text-ink sm:text-xl lg:text-[1.42rem]"
              style={{ textWrap: 'balance' }}
            >
              {profile.tagline}
            </p>

            <span
              className="inline-flex items-center gap-2 rounded-full bg-soft-pill px-4 py-1.5 font-sans text-xs font-medium text-ink"
              aria-label="Availability: Open to internships"
            >
              <span
                aria-hidden="true"
                className="status-dot h-2 w-2 rounded-full bg-accent"
              />
              Open to internships
            </span>

            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => onNavigate(e, '#projects')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 font-sans text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent"
                >
                  View Projects
                  <span aria-hidden="true" className="text-soft">
                    ↘
                  </span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-ink/35 bg-transparent px-6 py-3 font-sans text-sm font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-soft-pill"
                >
                  Download Resume
                  <span aria-hidden="true" className="text-xs">
                    ↓
                  </span>
                </a>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
