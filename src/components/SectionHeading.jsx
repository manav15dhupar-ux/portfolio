import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Editorial section header:
 * - Mono section number (01, 02…) in --accent next to a hairline rule
 * - Guaranteed-visible masked Cormorant Garamond display heading reveal on scroll
 */
export function SectionHeading({ number, title, italicWord, description, headingId }) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <div className="mb-12 sm:mb-16">
      <div className="mb-5 flex items-center gap-4">
        <span className="font-mono text-xs font-medium tracking-[0.16em] text-accent">
          {number}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id={headingId}
          className="font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink"
        >
          <span className="block overflow-hidden pb-1.5">
            <motion.span
              className="block"
              initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: prefersReduced ? 0 : 0.72, ease: EASE_EDITORIAL }}
            >
              {title}{' '}
              {italicWord && <span className="italic text-accent">{italicWord}</span>}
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
            className="max-w-md font-sans text-sm leading-relaxed text-ink/80 sm:text-[15px]"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
