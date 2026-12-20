import { profile } from '../data/profile';

/**
 * Full-width solid --soft color band displaying the three proof metrics.
 * No card borders inside the band; Instrument Serif lining numerals in --ink.
 */
export function ProofBand() {
  return (
    <section
      aria-label="Key highlights"
      className="w-full bg-soft text-ink"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-11 sm:grid-cols-3 sm:gap-6 sm:px-8 sm:py-14 lg:px-12">
        {profile.proofTiles.map((tile) => (
          <div
            key={tile.label}
            className="flex flex-col items-center text-center sm:items-start sm:text-left"
          >
            <span className="font-display lining-nums text-[clamp(3.2rem,5.6vw,4.6rem)] font-normal leading-[0.95] tracking-[-0.02em] text-ink">
              {tile.value}
            </span>
            <span className="mt-1.5 font-sans text-sm font-medium text-ink sm:text-[15px]">
              {tile.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
