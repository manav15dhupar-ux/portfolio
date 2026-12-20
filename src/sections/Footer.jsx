import { profile } from '../data/profile';

/**
 * Minimal editorial footer with hairline divider, back-to-top link, and palette note.
 */
export function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-ink/75">
          <span>
            © {year} {profile.name}
          </span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span>Palette: Sanzo Wada No. 296</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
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
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
