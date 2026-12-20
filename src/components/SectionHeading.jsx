import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Clean editorial section header (minimal decoration — no full-width hairline rule or mono caps).
 * Supports both light (--bg) and dark (--ink) bands.
 */
export function SectionHeading({
  number,
  title,
  italicWord,
  description,
  headingId,
  tone = 'light',
}) {
  const prefersReduced = usePrefersReducedMotion();
  const isDark = tone === 'dark';

  const numberClass = isDark ? 'text-soft' : 'text-accent';
  const titleClass = isDark ? 'text-bg' : 'text-ink';
  const italicClass = isDark ? 'text-soft' : 'text-accent';
  const descClass = isDark ? 'text-bg/80' : 'text-ink/80';

  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-baseline gap-4">
          <span
            className={`font-display lining-nums text-2xl font-normal leading-none sm:text-3xl ${numberClass}`}
          >
            {number}
          </span>
          <h2
            id={headingId}
            className={`font-display text-[clamp(2.8rem,5.8vw,5rem)] font-normal leading-[0.98] tracking-[-0.02em] ${titleClass}`}
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.6, ease: EASE_EDITORIAL }}
              >
                {title}{' '}
                {italicWord && <span className={`italic ${italicClass}`}>{italicWord}</span>}
              </motion.span>
            </span>
          </h2>
        </div>

        {description && (
          <motion.p
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: prefersReduced ? 0 : 0.65,
              delay: prefersReduced ? 0 : 0.08,
              ease: EASE_EDITORIAL,
            }}
            className={`max-w-md font-sans text-sm leading-relaxed sm:text-[15px] ${descClass}`}
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
