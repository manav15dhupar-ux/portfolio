import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Editorial section header supporting both light (--bg) and dark (--ink) bands.
 * Uses transform/opacity-only reveals with a low viewport threshold so titles are always visible.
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
  const ruleClass = isDark ? 'bg-bg/20' : 'bg-border';
  const titleClass = isDark ? 'text-bg' : 'text-ink';
  const italicClass = isDark ? 'text-soft' : 'text-accent';
  const descClass = isDark ? 'text-bg/80' : 'text-ink/80';

  return (
    <div className="mb-12 sm:mb-14">
      <div className="mb-5 flex items-center gap-4">
        <span className={`font-mono lining-nums text-xs font-medium tracking-[0.16em] ${numberClass}`}>
          {number}
        </span>
        <span aria-hidden="true" className={`h-px flex-1 ${ruleClass}`} />
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id={headingId}
          className={`font-display text-[clamp(2.7rem,5.6vw,4.8rem)] font-normal leading-[1.02] tracking-[-0.02em] ${titleClass}`}
        >
          <span className="block overflow-hidden pb-1.5">
            <motion.span
              className="block"
              initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: prefersReduced ? 0 : 0.72, ease: EASE_EDITORIAL }}
            >
              {title}{' '}
              {italicWord && <span className={`italic ${italicClass}`}>{italicWord}</span>}
            </motion.span>
          </span>
        </h2>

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
