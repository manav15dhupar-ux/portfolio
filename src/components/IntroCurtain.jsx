import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

/**
 * Soft editorial curtain wipe in --soft on initial page load.
 * Animates strictly via transform so it stays fast and smooth.
 */
export function IntroCurtain() {
  const prefersReduced = usePrefersReducedMotion();
  const [show, setShow] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setShow(false);
      return;
    }

    const timer = window.setTimeout(() => setShow(false), 180);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[80] origin-top bg-soft"
          initial={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </AnimatePresence>
  );
}
