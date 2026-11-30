import React, { useRef, useState } from 'react';
import { Armchair, CalendarCheck, Plug, SpeakerSlash, WifiHigh } from '@phosphor-icons/react';
import { ASSETS, WORKSPACE_FEATURES, WORKSPACE_PASSES } from '../data/cafeData';
import { useCafe } from '../context/useCafe';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';
import DoubleBezelCard from './ui/DoubleBezelCard';
import MagneticButton from './ui/MagneticButton';

const ICON_MAP = {
  WifiHigh,
  Plug,
  SpeakerSlash,
  Armchair,
};

export default function Workspace() {
  const sectionRef = useRef(null);
  const photoWrapRef = useRef(null);
  const photoRef = useRef(null);
  const railFillRef = useRef(null);
  const stackRef = useRef(null);

  const [selectedPassId, setSelectedPassId] = useState(WORKSPACE_PASSES[0].id);
  const { openReservation } = useCafe();

  const activePass =
    WORKSPACE_PASSES.find((p) => p.id === selectedPassId) ?? WORKSPACE_PASSES[0];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // 1. Scrubbed depth parallax inside the workspace architectural frame
      if (photoRef.current && photoWrapRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.15, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: photoWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      // 2. Scrubbed gold spine progress along workspace pillars
      if (railFillRef.current && stackRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stackRef.current,
              start: 'top 72%',
              end: 'bottom 60%',
              scrub: 0.5,
            },
          }
        );
      }

      // 3. Responsive Sticky-Stack Depth Physics (Desktop >= 1024px) vs Crisp Stack (Mobile)
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray('.workspace-stack-card', stackRef.current);
        cards.forEach((card, i) => {
          const inner = card.querySelector('.workspace-stack-surface');
          if (!inner || i === cards.length - 1) return;

          const nextCard = cards[i + 1];
          gsap.to(inner, {
            scale: 0.94 - (cards.length - 2 - i) * 0.012,
            opacity: 0.74,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 80%',
              end: 'top 26%',
              scrub: true,
            },
          });
        });
      });

      mm.add('(max-width: 1023px)', () => {
        const cards = gsap.utils.toArray('.workspace-stack-card', stackRef.current);
        cards.forEach((card) => {
          gsap.from(card, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="workspace"
      ref={sectionRef}
      className="relative w-full bg-espresso-mid py-28 md:py-36"
    >
      {/* Ambient Warm Roast Highlight (Zero Black) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 80% 25%, rgba(201, 162, 39, 0.09), transparent 65%), radial-gradient(ellipse 50% 50% at 12% 85%, rgba(53, 94, 59, 0.14), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column on Desktop: Visual Showcase + Interactive Pass Selector */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <DoubleBezelCard innerClassName="bg-espresso-dark">
              <div
                ref={photoWrapRef}
                className="relative aspect-[4/3.6] w-full overflow-hidden bg-espresso"
              >
                <img
                  ref={photoRef}
                  src={ASSETS.workspaceImage}
                  alt="Walnut desk inside Lumé Café with laptop, ceramic espresso cup, and potted greenery"
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-dark/70 via-transparent to-transparent"
                />
              </div>

              {/* Interactive Workspace Pass Selector Below Photo (Zero Photo Overlay) */}
              <div className="border-t border-beige/12 bg-espresso-dark p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-beige-dark">Workspace Passes</span>
                  <span className="font-mono text-lg font-semibold text-gold-light tabular-nums">
                    {activePass.price}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {WORKSPACE_PASSES.map((pass) => {
                    const isSelected = pass.id === selectedPassId;
                    return (
                      <button
                        key={pass.id}
                        type="button"
                        onClick={() => setSelectedPassId(pass.id)}
                        className={[
                          'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 cursor-pointer',
                          isSelected
                            ? 'bg-gold text-espresso-dark'
                            : 'bg-espresso-mid text-beige ring-1 ring-beige/16 hover:text-cream',
                        ].join(' ')}
                      >
                        {pass.name.replace(' Pass', '').replace('Acoustic ', '')}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-beige">
                  {activePass.detail}
                </p>

                <div className="mt-5">
                  <MagneticButton
                    variant="primary"
                    icon={CalendarCheck}
                    className="w-full justify-between"
                    onClick={() => openReservation(activePass.id)}
                  >
                    Reserve a Table
                  </MagneticButton>
                </div>
              </div>
            </DoubleBezelCard>
          </div>

          {/* Right Column: Editorial Header + GSAP Sticky-Stack Pillar Deck */}
          <div className="lg:col-span-7">
            {/* Eyebrow #2 of 2 Across Entire Page */}
            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
              Remote-Work Sanctuary
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-cream sm:text-5xl md:text-6xl">
              Your Creative{' '}
              <em className="inline-block pb-1 font-normal italic leading-[1.12] text-gold-light">
                Second Home.
              </em>
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-beige">
              Built for writers, engineers, and designers who want the warmth of a specialty
              coffee bar without sacrificing speed, ergonomics, or quiet acoustics.
            </p>

            {/* Scrubbed Vertical Spine + Physical Sticky-Stack Deck */}
            <div ref={stackRef} className="relative mt-12 pl-6 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-[2px] rounded-full bg-beige/14"
              />
              <div
                ref={railFillRef}
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-gold-light via-gold to-forest-light will-change-transform"
              />

              <div className="space-y-6 lg:space-y-12">
                {WORKSPACE_FEATURES.map((feature, idx) => {
                  const IconComp = ICON_MAP[feature.iconName] ?? WifiHigh;
                  const stickyTopOffset = `${7.25 + idx * 1.15}rem`;

                  return (
                    <div
                      key={feature.id}
                      className="workspace-stack-card lg:sticky"
                      style={{ top: stickyTopOffset, zIndex: idx + 1 }}
                    >
                      <div className="workspace-stack-surface origin-top will-change-transform">
                        <DoubleBezelCard innerClassName="bg-espresso-dark p-6 sm:p-8">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-espresso-light/55 text-gold-light ring-1 ring-beige/18">
                                <IconComp weight="light" className="h-6 w-6" aria-hidden="true" />
                              </div>
                              <div>
                                <h3 className="font-display text-2xl font-semibold text-cream sm:text-[1.7rem]">
                                  {feature.title}
                                </h3>
                                <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-beige">
                                  {feature.desc}
                                </p>
                              </div>
                            </div>

                            <span className="shrink-0 self-start rounded-full bg-espresso-mid px-3.5 py-1.5 font-mono text-xs font-medium text-gold-light ring-1 ring-beige/14 tabular-nums">
                              {feature.metric}
                            </span>
                          </div>
                        </DoubleBezelCard>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
