import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

/**
 * Thin --accent scroll-progress bar pinned to the top edge of the viewport.
 */
export function ScrollProgress() {
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
