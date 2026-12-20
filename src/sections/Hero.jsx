import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { MagneticButton } from '../components/MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Editorial Hero section:
 * - Fluid Cormorant Garamond display name with italic surname & tight smaller --accent period
 * - Right-side editorial detail block (location, focus, thin rule, rotating circular badge)
 * - Balanced tagline + "Open to internships" chip + 3 proof tiles (100K / 4 / 2)
 */
export function Hero({ onNavigate }) {
  const prefersReduced = usePrefersReducedMotion();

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
      className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pb-10 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pb-12 lg:pt-14"
    >
      {/* Top editorial metadata row */}
      <motion.div
        {...fadeUp(0.38)}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Portfolio · Vol. 01
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75">
          {profile.role}
        </p>
      </motion.div>

      {/* Main asymmetric hero stage */}
      <div className="my-auto py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Left 9 cols: huge display name */}
          <div className="lg:col-span-9">
            <h1 className="font-display font-normal text-ink">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  {...lineReveal(0.28)}
                  className="block text-[clamp(4rem,12.2vw,10.8rem)] leading-[0.88] tracking-[-0.03em]"
                >
                  {profile.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2 sm:pl-[8%] lg:pl-[14%]">
                <motion.span
                  {...lineReveal(0.4)}
                  className="inline-block pr-4 text-[clamp(4rem,12.2vw,10.8rem)] italic leading-[0.88] tracking-[-0.025em] text-ink"
                >
                  {profile.lastName}
                  <span
                    aria-hidden="true"
                    className="ml-[-0.03em] not-italic text-[0.62em] text-accent"
                  >
                    .
                  </span>
                </motion.span>
              </span>
            </h1>
          </div>

          {/* Right 3 cols: clean editorial detail block + rotating badge */}
          <motion.aside
            {...fadeUp(0.52)}
            aria-label="Current details"
            className="flex items-end justify-between gap-6 border-t border-border pt-6 lg:col-span-3 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:text-right"
          >
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Based in
                </p>
                <p className="mt-1 font-sans text-sm font-medium text-ink">
                  {profile.location}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Focus
                </p>
                <p className="mt-1 font-sans text-sm font-medium text-ink">
                  Machine Learning · MLOps
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-4">
              <span
                aria-hidden="true"
                className="hidden h-px w-16 bg-border lg:block"
              />
              <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
                <svg
                  viewBox="0 0 120 120"
                  className="badge-spin h-full w-full text-accent"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="hero-badge-circle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    className="fill-current font-mono font-medium uppercase"
                    fontSize="10.8"
                    letterSpacing="2.8"
                  >
                    <textPath href="#hero-badge-circle" startOffset="0%">
                      OPEN TO INTERNSHIPS · 2026 ·
                    </textPath>
                  </text>
                </svg>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-medium text-ink"
                >
                  ↓
                </span>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Lower block: status chip + balanced tagline + CTAs */}
        <motion.div
          {...fadeUp(0.6)}
          className="mt-9 grid grid-cols-1 gap-8 border-t border-border pt-7 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-4">
            <span
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-soft-pill px-4 py-2 font-mono text-[11px] font-medium tracking-[0.04em] text-ink"
              aria-label="Availability: Open to internships"
            >
              <span
                aria-hidden="true"
                className="status-dot h-2 w-2 rounded-full bg-accent"
              />
              Open to internships
            </span>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <p
              className="max-w-3xl font-sans text-xl font-normal leading-[1.35] tracking-[-0.01em] text-ink sm:text-2xl lg:text-[1.78rem]"
              style={{ textWrap: 'balance' }}
            >
              {profile.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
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
                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-soft-pill px-6 py-3 font-sans text-sm font-medium text-ink transition-colors duration-300 hover:border-accent hover:bg-soft-hover"
                >
                  Download Resume
                  <span aria-hidden="true" className="font-mono text-xs">
                    ↓
                  </span>
                </a>
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        {/* Three proof tiles */}
        <motion.div
          {...fadeUp(0.7)}
          aria-label="Highlights"
          className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-5"
        >
          {profile.proofTiles.map((tile) => (
            <div
              key={tile.label}
              className="group flex items-baseline justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-4 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-soft sm:flex-col sm:items-start sm:justify-center sm:gap-1 sm:px-6 sm:py-5"
            >
              <span className="font-display lining-nums text-[clamp(2.3rem,4vw,3.3rem)] font-medium leading-none tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent">
                {tile.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {tile.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        {...fadeUp(0.78)}
        className="flex items-center justify-between pt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
      >
        <span>Scroll to explore</span>
        <span aria-hidden="true" className="text-sm leading-none">
          ↓
        </span>
      </motion.div>
    </section>
  );
}
