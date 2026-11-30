import React, { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

/**
 * Top-edge architectural scroll progress hairline driven strictly by GSAP ScrollTrigger.
 * Pure GPU scaleX transform; zero React state updates on scroll.
 */
export default function ScrollProgressRibbon() {
  const barRef = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !barRef.current) return;

    gsap.fromTo(
      barRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      }
    );
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] bg-espresso-light/35"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-gold via-gold-light to-cream will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
