import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_CLIP = [0.76, 0, 0.24, 1];
const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Full-screen editorial navigation overlay in --ink:
 * - Circular clip-path reveal growing from the MENU button (reverses on close)
 * - Hovering a link turns it italic in --soft, shifts right, and dims others to 35%
 * - Rounded preview card on the right (hidden on mobile) reflecting hovered link
 * - ESC and CLOSE restore focus to the MENU button
 */
export function MenuOverlay({
  isOpen,
  activeSection,
  origin,
  onClose,
  onNavigate,
}) {
  const prefersReduced = usePrefersReducedMotion();
  const closeButtonRef = useRef(null);
  const [hoveredSection, setHoveredSection] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setHoveredSection(null);
      return;
    }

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

  const previewKey = hoveredSection || activeSection || 'about';
  const originX = typeof origin?.x === 'number' && origin.x > 0 ? `${origin.x}px` : '92%';
  const originY = typeof origin?.y === 'number' && origin.y > 0 ? `${origin.y}px` : '32px';
  const clipOrigin = `${originX} ${originY}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="site-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { clipPath: `circle(0px at ${clipOrigin})` }
          }
          animate={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: `circle(150vmax at ${clipOrigin})` }
          }
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { clipPath: `circle(0px at ${clipOrigin})` }
          }
          transition={{
            duration: prefersReduced ? 0.15 : 0.62,
            ease: EASE_CLIP,
          }}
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

          {/* Main grid: giant serif links left + preview card right (hidden on mobile) */}
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 py-8 md:grid-cols-12">
            <nav
              aria-label="Primary sections"
              className="md:col-span-7"
              onMouseLeave={() => setHoveredSection(null)}
            >
              <ul className="space-y-2 sm:space-y-3">
                {profile.navLinks.map((item, idx) => {
                  const sectionKey = item.href.replace('#', '');
                  const isActive = activeSection === sectionKey;
                  const isHovered = hoveredSection === sectionKey;
                  const isDimmed = hoveredSection !== null && !isHovered;

                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.45,
                          delay: prefersReduced ? 0 : 0.14 + idx * 0.05,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        <a
                          href={item.href}
                          onMouseEnter={() => setHoveredSection(sectionKey)}
                          onFocus={() => setHoveredSection(sectionKey)}
                          onBlur={() => setHoveredSection(null)}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`group inline-flex items-baseline gap-4 transition-[transform,opacity] duration-300 ease-out sm:gap-6 ${
                            isDimmed ? 'opacity-35' : 'opacity-100'
                          } ${isHovered ? 'translate-x-3' : ''}`}
                        >
                          <span className="font-mono lining-nums text-xs tracking-[0.16em] text-soft sm:text-sm">
                            {item.number}
                          </span>
                          <span
                            className={`font-display text-[clamp(3.1rem,8.2vw,6.2rem)] font-normal leading-[0.95] tracking-[-0.02em] transition-colors duration-300 ${
                              isHovered || isActive
                                ? 'italic text-soft'
                                : 'text-bg'
                            }`}
                          >
                            {item.label}
                          </span>
                          {isActive && !isHovered && (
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

            {/* Right preview card (desktop / tablet only) */}
            <div
              aria-hidden="true"
              className="hidden md:col-span-5 md:flex md:justify-end"
            >
              <div className="relative h-[300px] w-full max-w-[380px] overflow-hidden rounded-[28px] border border-bg/15 bg-bg text-ink shadow-[0_28px_60px_-28px_rgba(0,0,0,0.5)] lg:h-[340px]">
                <AnimatePresence mode="wait">
                  {previewKey === 'about' && (
                    <motion.div
                      key="preview-about"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.25 }}
                      className="relative h-full w-full"
                    >
                      <picture className="block h-full w-full">
                        <source srcSet={profile.photoUrl} type="image/webp" />
                        <img
                          src={profile.photoFallbackUrl}
                          alt=""
                          width={900}
                          height={812}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      </picture>
                      <div className="pointer-events-none absolute inset-0 bg-soft/10 mix-blend-multiply" />
                      <div className="absolute inset-x-0 bottom-0 bg-ink/80 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-bg">
                        01 · {profile.name}
                      </div>
                    </motion.div>
                  )}

                  {previewKey === 'projects' && (
                    <motion.div
                      key="preview-projects"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.25 }}
                      className="relative flex h-full w-full flex-col bg-card"
                    >
                      <div className="flex h-7 items-center gap-1.5 border-b border-border px-3.5">
                        <span className="h-2 w-2 rounded-full bg-accent/55" />
                        <span className="h-2 w-2 rounded-full bg-soft" />
                        <span className="h-2 w-2 rounded-full bg-ink/25" />
                      </div>
                      <picture className="flex min-h-0 w-full flex-1">
                        <source srcSet={projects[0].image} type="image/webp" />
                        <img
                          src={projects[0].imageFallback}
                          alt=""
                          width={projects[0].imageWidth}
                          height={projects[0].imageHeight}
                          loading="lazy"
                          decoding="async"
                          className="min-h-0 w-full flex-1 object-cover object-top"
                        />
                      </picture>
                      <div className="border-t border-border bg-bg px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        02 · {projects[0].title} &amp; {projects.length - 1} more
                      </div>
                    </motion.div>
                  )}

                  {previewKey === 'education' && (
                    <motion.div
                      key="preview-education"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.25 }}
                      className="flex h-full w-full flex-col justify-between p-8"
                    >
                      <span className="font-mono lining-nums text-[11px] uppercase tracking-[0.16em] text-accent">
                        03 · Education
                      </span>
                      <p className="font-display lining-nums text-[2.3rem] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
                        Ajeenkya DYPU <span className="italic text-accent">· 2029</span>
                      </p>
                      <span className="font-mono text-[11px] text-ink/70">
                        CSE with a minor in AI
                      </span>
                    </motion.div>
                  )}

                  {previewKey === 'contact' && (
                    <motion.div
                      key="preview-contact"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.25 }}
                      className="flex h-full w-full flex-col justify-between p-8"
                    >
                      <span className="font-mono lining-nums text-[11px] uppercase tracking-[0.16em] text-accent">
                        04 · Contact
                      </span>
                      <p className="font-display text-[2.2rem] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
                        Let&rsquo;s build <span className="italic text-accent">something.</span>
                      </p>
                      <span className="break-all font-mono text-xs text-ink">
                        {profile.email}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom contact & socials */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 border-t border-bg/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
