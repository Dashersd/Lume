import React, { useRef, useState } from 'react';
import { SENSORY_CHAPTERS } from '../data/cafeData';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';
import DoubleBezelCard from './ui/DoubleBezelCard';

const MANIFESTO_WORDS =
  'A sanctuary of warm cedar, slow-extracted coffee, and quiet afternoon light shaped for clear thinking and unhurried conversation.'.split(
    ' '
  );

export default function Atmosphere() {
  const sectionRef = useRef(null);
  const manifestoRef = useRef(null);
  const pinWrapRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // 1. Scrubbed word-by-word illumination across all breakpoints
      const words = gsap.utils.toArray('.manifesto-word', manifestoRef.current);
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );
      }

      // 2. Responsive GSAP MatchMedia: Pinned Horizontal Pan on Desktop, Clean Vertical Reveal on Mobile
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const wrap = pinWrapRef.current;
        const track = trackRef.current;
        if (!wrap || !track) return;

        const getDistance = () => Math.max(0, track.scrollWidth - wrap.clientWidth);

        const horizontalTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                SENSORY_CHAPTERS.length - 1,
                Math.floor(self.progress * SENSORY_CHAPTERS.length)
              );
              setActiveSlide((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        // Counter-directional inner photo parallax synced to horizontal pan
        const slides = gsap.utils.toArray('.sensory-slide', track);
        slides.forEach((slide) => {
          const img = slide.querySelector('.sensory-slide-img');
          if (!img) return;
          gsap.fromTo(
            img,
            { xPercent: -7, scale: 1.14 },
            {
              xPercent: 7,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: slide,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });

        // Horizontal progress hairline synced to pinned travel
        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: wrap,
                start: 'top top',
                end: () => `+=${getDistance()}`,
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      mm.add('(max-width: 1023px)', () => {
        const cards = gsap.utils.toArray('.mobile-sensory-card', sectionRef.current);
        cards.forEach((card) => {
          gsap.from(card, {
            y: 28,
            opacity: 0,
            duration: 0.75,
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
      id="atmosphere"
      ref={sectionRef}
      className="relative w-full bg-espresso-dark"
    >
      {/* Warm Radial Roast Glow (Zero Black) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(74, 44, 42, 0.72), transparent 68%), radial-gradient(ellipse 50% 40% at 85% 92%, rgba(201, 162, 39, 0.08), transparent 65%)',
        }}
      />

      {/* Part 1: Scrubbed Editorial Manifesto */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 md:px-10 md:pt-36 md:pb-20">
        <div ref={manifestoRef} className="max-w-4xl">
          <h2 className="font-display text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-cream sm:text-4xl md:text-5xl lg:text-[3.45rem]">
            {MANIFESTO_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={[
                  'manifesto-word mr-[0.26em] inline-block',
                  idx >= 4 && idx <= 6 ? 'pb-1 italic text-gold-light' : '',
                ].join(' ')}
              >
                {word}
              </span>
            ))}
          </h2>
        </div>
      </div>

      {/* Part 2 (Desktop): Canonical GSAP Pinned Horizontal Sensory Gallery */}
      <div
        ref={pinWrapRef}
        className="relative z-10 hidden min-h-[100dvh] w-full flex-col justify-center overflow-hidden pt-20 pb-12 lg:flex"
      >
        <div className="mx-auto mb-6 flex w-full max-w-7xl items-end justify-between px-10">
          <div className="flex items-center gap-8">
            {SENSORY_CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.id}
                className={[
                  'transition-opacity duration-400',
                  activeSlide === idx ? 'opacity-100' : 'opacity-40',
                ].join(' ')}
              >
                <span className="block font-mono text-sm text-gold-light tabular-nums">
                  {chapter.metric}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-cream">
                  {chapter.title}
                </span>
              </div>
            ))}
          </div>

          <div className="w-56">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-beige/16">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-gold to-gold-light will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Scrolling Cinema Track */}
        <div
          ref={trackRef}
          className="flex items-stretch gap-8 pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-[12vw] will-change-transform"
        >
          {SENSORY_CHAPTERS.map((chapter) => (
            <article
              key={chapter.id}
              className="sensory-slide w-[74vw] max-w-[920px] shrink-0"
            >
              <DoubleBezelCard
                spotlight={false}
                className="h-full"
                innerClassName="grid h-[64dvh] max-h-[560px] min-h-[430px] grid-cols-12 bg-espresso-mid/95"
              >
                {/* Left Pure Photograph with Counter-Parallax */}
                <div className="relative col-span-7 overflow-hidden bg-espresso-dark">
                  <img
                    src={chapter.image}
                    alt={chapter.alt}
                    loading="lazy"
                    className="sensory-slide-img h-full w-full object-cover will-change-transform"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-espresso-mid/55"
                  />
                </div>

                {/* Right Architectural Sensory Details (Never Overlaid on Photo) */}
                <div className="col-span-5 flex flex-col justify-between p-8 xl:p-10">
                  <div>
                    <div className="font-mono text-4xl font-medium tracking-tight text-gold-light tabular-nums xl:text-5xl">
                      {chapter.metric}
                    </div>
                    <div className="mt-1.5 text-xs text-beige-dark">
                      {chapter.metricLabel}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-semibold leading-tight text-cream xl:text-4xl">
                      {chapter.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-beige xl:text-base">
                      {chapter.summary}
                    </p>
                  </div>
                </div>
              </DoubleBezelCard>
            </article>
          ))}
        </div>
      </div>

      {/* Part 2 (Mobile / Tablet Collapse): Clean Vertical Architectural Stack */}
      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-6 px-4 pb-24 sm:px-6 lg:hidden">
        {SENSORY_CHAPTERS.map((chapter) => (
          <article key={`mobile-${chapter.id}`} className="mobile-sensory-card">
            <DoubleBezelCard spotlight={false} innerClassName="bg-espresso-mid/95">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso-dark">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-mid/75 via-transparent to-transparent"
                />
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-3xl font-semibold text-cream">
                    {chapter.title}
                  </h3>
                  <span className="font-mono text-2xl font-medium text-gold-light tabular-nums">
                    {chapter.metric}
                  </span>
                </div>
                <p className="mt-1 text-xs text-beige-dark">{chapter.metricLabel}</p>
                <p className="mt-3 text-sm leading-relaxed text-beige">{chapter.summary}</p>
              </div>
            </DoubleBezelCard>
          </article>
        ))}
      </div>
    </section>
  );
}
