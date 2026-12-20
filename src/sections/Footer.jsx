import { profile } from '../data/profile';

/**
 * Editorial statement footer:
 * Oversized edge-to-edge Cormorant Garamond wordmark above compact mono links.
 */
export function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg text-ink">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        {/* Giant display wordmark across full width */}
        <p
          aria-hidden="true"
          className="select-none text-center font-display text-[clamp(3.3rem,14.8vw,13.6rem)] font-normal leading-[0.86] tracking-[-0.03em] text-ink"
        >
          {profile.firstName}{' '}
          <span className="italic">{profile.lastName}</span>
          <span className="ml-[-0.03em] text-[0.6em] text-accent">.</span>
        </p>

        {/* Bottom hairline bar with compact mono links */}
        <div className="mt-10 flex flex-col gap-5 border-t border-border pt-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-ink/75">
            <span>
              © {year} {profile.name}
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span>Sanzo Wada No. 296</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
            <a
              href={`mailto:${profile.email}`}
              className="editorial-link transition-colors hover:text-accent"
            >
              Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href="#top"
              onClick={(e) => onNavigate(e, '#top')}
              className="editorial-link text-accent transition-colors hover:text-ink"
            >
              Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
