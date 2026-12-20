import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Full-screen editorial navigation overlay in --ink with huge serif links in --bg.
 * - Active section is highlighted in --soft
 * - ESC and CLOSE close the overlay and restore focus to the MENU button
 * - Section links close the overlay, unlock body/Lenis scroll, and smooth-scroll cleanly
 */
export function MenuOverlay({ isOpen, activeSection, onClose, onNavigate }) {
  const prefersReduced = usePrefersReducedMotion();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Move focus to CLOSE button when overlay opens for keyboard accessibility
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleLinkClick = (event, href) => {
    onClose(false);
    onNavigate(event, href, { fromMenu: true });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="site-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '-3%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-2%' }}
          transition={{ duration: prefersReduced ? 0.1 : 0.44, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ink px-6 py-5 text-bg sm:px-8 lg:px-12"
        >
          {/* Top bar */}
          <div className="mx-auto flex h-12 w-full max-w-[1440px] items-center justify-between border-b border-bg/15 pb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-bg/70">
              Index — {profile.monogram}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => onClose(true)}
              className="editorial-link font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bg transition-colors hover:text-soft sm:text-xs"
            >
              Close
            </button>
          </div>

          {/* Primary giant serif navigation */}
          <nav
            aria-label="Primary sections"
            className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center py-8"
          >
            <ul className="space-y-2 sm:space-y-3">
              {profile.navLinks.map((item, idx) => {
                const sectionKey = item.href.replace('#', '');
                const isActive = activeSection === sectionKey;

                return (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '105%' }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-40%' }}
                      transition={{
                        duration: prefersReduced ? 0.05 : 0.58,
                        delay: prefersReduced ? 0 : 0.06 + idx * 0.05,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        aria-current={isActive ? 'location' : undefined}
                        className="group inline-flex items-baseline gap-4 transition-transform duration-500 ease-out hover:translate-x-3 sm:gap-6"
                      >
                        <span className="font-mono text-xs tracking-[0.16em] text-soft sm:text-sm">
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-[clamp(3.2rem,9vw,6.8rem)] font-normal leading-[0.95] tracking-[-0.02em] transition-colors duration-300 ${
                            isActive
                              ? 'italic text-soft'
                              : 'text-bg group-hover:italic group-hover:text-soft'
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="mb-2 h-2 w-2 rounded-full bg-soft sm:mb-3"
                          />
                        )}
                      </a>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom contact & socials */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.45, delay: prefersReduced ? 0 : 0.24 }}
            className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 border-t border-bg/15 pt-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-bg/60">
                Direct mail
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="editorial-link font-sans text-sm text-bg transition-colors hover:text-soft sm:text-base"
              >
                {profile.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.14em] text-bg/85">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link transition-colors hover:text-soft"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link transition-colors hover:text-soft"
              >
                GitHub ↗
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="editorial-link transition-colors hover:text-soft"
              >
                Resume ↓
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
