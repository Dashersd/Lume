import React, { useRef } from 'react';
import { Diamond } from '@phosphor-icons/react';
import { ROAST_MARQUEE_ITEMS } from '../data/cafeData';
import { ScrollTrigger, gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';

/**
 * Single kinetic typographic ribbon on the page.
 * Driven by GSAP with scroll-velocity acceleration & direction reversal;
 * pauses gently on hover and collapses cleanly under prefers-reduced-motion.
 */
export default function RoastMarquee() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const loopRef = useRef(null);
  const baseDirectionRef = useRef(1);

  const repeated = [...ROAST_MARQUEE_ITEMS, ...ROAST_MARQUEE_ITEMS];

  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current) return;

      const loop = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      loopRef.current = loop;

      const velocityTrigger = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          if (Math.abs(velocity) < 20) return;

          const dir = velocity >= 0 ? 1 : -1;
          baseDirectionRef.current = dir;
          const boosted = gsap.utils.clamp(-4.2, 4.2, dir * (1 + Math.abs(velocity) / 480));

          gsap.to(loop, {
            timeScale: boosted,
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, {
                timeScale: baseDirectionRef.current,
                duration: 0.9,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
          });
        },
      });

      return () => {
        velocityTrigger.kill();
        loop.kill();
        loopRef.current = null;
      };
    },
    { scope: wrapRef }
  );

  const handleMouseEnter = () => {
    if (!loopRef.current) return;
    gsap.to(loopRef.current, { timeScale: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
  };

  const handleMouseLeave = () => {
    if (!loopRef.current) return;
    gsap.to(loopRef.current, {
      timeScale: baseDirectionRef.current,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: true,
    });
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Roastery craft highlights"
      className="relative w-full overflow-hidden border-y border-beige/14 bg-espresso-dark py-5"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-display text-xl font-medium italic tracking-wide text-beige md:text-2xl">
              {label}
            </span>
            <Diamond
              weight="fill"
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 text-gold"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
