import { forwardRef } from 'react';
import { profile } from '../data/profile';

/**
 * Editorial top bar:
 * Left: geometric monogram | Center: name | Right: MENU trigger
 * Solid --bg background with zero backdrop-filter blur artifacts.
 */
export const Header = forwardRef(function Header(
  { menuOpen, onOpenMenu, onNavigate },
  menuButtonRef
) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-bg">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-3 items-center px-5 sm:px-8 lg:px-12">
        {/* Left: Monogram */}
        <a
          href="#top"
          onClick={(e) => onNavigate(e, '#top')}
          aria-label={`${profile.name} — back to top`}
          className="inline-flex w-fit items-center gap-2.5 text-ink transition-opacity duration-300 hover:opacity-75"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-ink/20 bg-ink text-bg"
          >
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
              <path
                d="M5.5 23V9h2.6l4.2 7.2L16.5 9h2.6v14h-2.4V13.4l-3.8 6.1h-1.2l-3.8-6.1V23H5.5Z"
                fill="currentColor"
              />
              <path
                d="M21 9h2.6c2.9 0 4.6 2.1 4.6 7s-1.7 7-4.6 7H21V9Zm2.3 11.7h.3c1.6 0 2.4-1.3 2.4-4.7s-.8-4.7-2.4-4.7h-.3v9.4Z"
                fill="var(--soft)"
              />
            </svg>
          </span>
        </a>

        {/* Center: Name (DM Sans) */}
        <a
          href="#top"
          onClick={(e) => onNavigate(e, '#top')}
          className="justify-self-center whitespace-nowrap font-sans text-sm font-medium tracking-[0.01em] text-ink transition-colors duration-300 hover:text-accent sm:text-[15px]"
        >
          {profile.name}
        </a>

        {/* Right: MENU trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenMenu}
          aria-expanded={menuOpen}
          aria-controls="site-menu-overlay"
          className="editorial-link justify-self-end font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:text-accent sm:text-xs"
        >
          Menu
        </button>
      </div>
    </header>
  );
});
