import { useEffect, useRef, useState } from 'react';
import { orbitRings } from '../data/skills';
import { profile } from '../data/profile';
import { TechLogo } from '../components/TechLogo';

const LOGICAL_SIZE = 560;

/**
 * Concentric CSS-transform-only Skills Orbit with colorful brand logos.
 * - MD monogram nucleus (--ink circle, --bg italic Instrument Serif text)
 * - Three concentric dashed rings rotating independently with counter-rotating upright chips
 * - Pauses on hover; static when prefers-reduced-motion is enabled
 * - Visual orbit is aria-hidden with a matching visually-hidden semantic list
 */
export function SkillsOrbit() {
  const wrapperRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(Math.min(1, width / LOGICAL_SIZE));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      id="skills"
      aria-labelledby="skills-orbit-heading"
      className="relative w-full overflow-x-clip bg-card/55 py-16 sm:py-24"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 sm:px-8 lg:px-12">
        <h2
          id="skills-orbit-heading"
          className="mb-10 text-center font-display text-[clamp(2.6rem,5vw,4.2rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink sm:mb-12"
        >
          The stack, <span className="italic text-accent">in orbit.</span>
        </h2>

        {/* Visually-hidden accessible list matching the orbit exactly */}
        <div className="sr-only">
          {orbitRings.map((ring) => (
            <div key={ring.id}>
              <h3>{ring.label}</h3>
              <ul>
                {ring.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Responsive centered square wrapper (max 540px, scales down cleanly under 640px) */}
        <div
          ref={wrapperRef}
          aria-hidden="true"
          className="relative aspect-square w-full max-w-[560px]"
        >
          <div
            className="orbit-stage absolute left-1/2 top-1/2 flex h-[560px] w-[560px] items-center justify-center"
            style={{
              transform: `translate(-50%, -50%) scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
            {/* Concentric rotating rings (render outer -> inner so inner chips layer cleanly) */}
            {[...orbitRings].reverse().map((ring) => {
              const radius = ring.diameter / 2;

              return (
                <div
                  key={ring.id}
                  className={`${ring.ringClass} absolute rounded-full`}
                  style={{
                    width: `${ring.diameter}px`,
                    height: `${ring.diameter}px`,
                    border: `1.5px dashed ${ring.borderColor}`,
                  }}
                >
                  {ring.items.map((skill, idx) => {
                    const angleDeg = (idx / ring.items.length) * 360 - 90;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const x = radius + radius * Math.cos(angleRad);
                    const y = radius + radius * Math.sin(angleRad);

                    return (
                      <div
                        key={skill}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${x}px`, top: `${y}px` }}
                      >
                        <span
                          className={`${ring.chipClass} inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.02em] text-ink shadow-[0_6px_16px_-10px_rgba(52,69,76,0.28)]`}
                        >
                          <TechLogo name={skill} className="h-3.5 w-3.5 shrink-0" />
                          <span>{skill}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* Center nucleus: MD monogram */}
            <div className="relative z-10 flex h-[74px] w-[74px] items-center justify-center rounded-full bg-ink text-bg shadow-[0_14px_30px_-14px_rgba(52,69,76,0.55)]">
              <span className="font-display text-[1.85rem] italic leading-none tracking-[-0.02em]">
                {profile.monogram}
              </span>
            </div>
          </div>
        </div>

        {/* Minimal ring legend */}
        <ul
          aria-hidden="true"
          className="mt-8 flex flex-wrap items-center justify-center gap-6 font-sans text-xs font-medium text-ink/80"
        >
          {orbitRings.map((ring) => (
            <li key={ring.id} className="inline-flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: ring.dotColor }}
              />
              <span>{ring.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
