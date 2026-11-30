import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quotes, Star } from '@phosphor-icons/react';
import { REVIEWS } from '../data/cafeData';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';
import DoubleBezelCard from './ui/DoubleBezelCard';

export default function Testimonials() {
  const sectionRef = useRef(null);
  const spotlightRef = useRef(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const currentReview = REVIEWS[featuredIndex];

  // 1. Scroll-triggered entrance for header and staggered editorial guest wall
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.testimonials-header', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.testimonials-header',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.review-wall-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.review-wall-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  // 2. GSAP quote spotlight crossfade on guest switch
  useGSAP(
    () => {
      if (prefersReducedMotion() || !spotlightRef.current) return;

      gsap.fromTo(
        spotlightRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      );
    },
    { scope: sectionRef, dependencies: [featuredIndex] }
  );

  const handlePrev = () => {
    setFeaturedIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-espresso py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 24% 30%, rgba(201, 162, 39, 0.08), transparent 64%), radial-gradient(ellipse 55% 45% at 85% 80%, rgba(47, 26, 25, 0.55), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
        {/* Stacked Editorial Heading (No Eyebrow) */}
        <div className="testimonials-header flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-cream sm:text-5xl md:text-6xl">
              Voices Around{' '}
              <em className="inline-block pb-1 font-normal italic leading-[1.12] text-gold-light">
                the Bar.
              </em>
            </h2>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-beige">
              Designers, engineers, and specialty coffee regulars who make Lumé part of their
              weekly rhythm.
            </p>
          </div>

          {/* Spotlight Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso-dark/85 text-cream ring-1 ring-beige/20 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold active:scale-[0.96] cursor-pointer"
            >
              <ArrowLeft weight="regular" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso-dark/85 text-cream ring-1 ring-beige/20 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold active:scale-[0.96] cursor-pointer"
            >
              <ArrowRight weight="regular" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Featured Spotlight Quote */}
        <div className="mt-12">
          <DoubleBezelCard innerClassName="bg-espresso-dark/94 p-7 sm:p-10 md:p-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div ref={spotlightRef} className="lg:col-span-9 will-change-transform">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: currentReview.stars }).map((_, idx) => (
                    <Star
                      key={idx}
                      weight="fill"
                      aria-hidden="true"
                      className="h-4 w-4 text-gold-light"
                    />
                  ))}
                  <span className="ml-2 font-mono text-xs text-beige-dark">
                    Usual order: {currentReview.favoriteOrder}
                  </span>
                </div>

                <div className="mt-6 min-h-[120px] sm:min-h-[108px]">
                  <blockquote className="font-display text-2xl font-medium leading-[1.3] text-cream sm:text-3xl md:text-[2.1rem]">
                    &ldquo;{currentReview.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold text-cream">{currentReview.name}</span>
                  <span className="text-beige-dark">-</span>
                  <span className="text-gold-light">{currentReview.role}</span>
                  <span className="text-beige-dark">at {currentReview.company}</span>
                </div>
              </div>

              <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-espresso-mid text-gold/75 ring-1 ring-beige/14">
                  <Quotes weight="light" className="h-11 w-11" aria-hidden="true" />
                </div>
              </div>
            </div>
          </DoubleBezelCard>
        </div>

        {/* Asymmetric Offset 2-Column Editorial Guest Grid */}
        <div className="review-wall-grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((review, idx) => {
            const isSelected = idx === featuredIndex;
            const isRightColumn = idx % 2 === 1;

            return (
              <button
                key={review.id}
                type="button"
                onClick={() => setFeaturedIndex(idx)}
                className={[
                  'review-wall-card w-full text-left transition-transform duration-500 hover:-translate-y-1 cursor-pointer',
                  isRightColumn ? 'md:translate-y-6' : '',
                ].join(' ')}
              >
                <div
                  className={[
                    'h-full rounded-[1.75rem] p-6 sm:p-7 transition-all duration-400',
                    isSelected
                      ? 'bg-espresso-dark ring-1 ring-gold/55 shadow-roast-soft'
                      : 'bg-espresso-mid/70 ring-1 ring-beige/14 hover:bg-espresso-dark/80 hover:ring-beige/28',
                  ].join(' ')}
                >
                  <p className="text-sm leading-relaxed text-cream/92 sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-beige/12 pt-4">
                    <div>
                      <div className="text-sm font-semibold text-cream">{review.name}</div>
                      <div className="text-xs text-beige-dark">
                        {review.role}, {review.company}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-gold-light">
                      {review.favoriteOrder}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
