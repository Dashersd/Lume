import React, { useRef, useState } from 'react';
import { BagSimple, CalendarCheck, Check, Clock, Copy, MapPin, Phone } from '@phosphor-icons/react';
import { CAFE_INFO } from '../data/cafeData';
import { useCafe } from '../context/useCafe';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';
import DoubleBezelCard from './ui/DoubleBezelCard';
import MagneticButton from './ui/MagneticButton';

export default function CTA() {
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);
  const cardWrapRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const { openReservation, setIsTrayOpen, showToast } = useCafe();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // 1. Scrubbed architectural watermark parallax
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { yPercent: -16 },
          {
            yPercent: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      // 2. Scrubbed Double-Bezel sanctuary lift on arrival
      if (cardWrapRef.current) {
        gsap.fromTo(
          cardWrapRef.current,
          { scale: 0.95, y: 36, opacity: 0.75 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: cardWrapRef.current,
              start: 'top 90%',
              end: 'top 46%',
              scrub: 0.6,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.fullAddress);
      setCopied(true);
      showToast('Address copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast('Address: 42 Golden Ray Boulevard, CA 90210.');
    }
  };

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-espresso-mid py-28 md:py-36"
    >
      {/* Subtle Architectural Watermark in Warm Espresso Tone (Zero Black) */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none will-change-transform"
      >
        <span className="font-display text-[22vw] font-bold tracking-[0.12em] text-espresso/55 leading-none">
          LUMÉ
        </span>
      </div>

      {/* Warm Golden Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold/12 blur-3xl"
      />

      <div
        ref={cardWrapRef}
        className="relative z-10 mx-auto w-full max-w-5xl px-4 will-change-transform sm:px-6 md:px-10"
      >
        <DoubleBezelCard innerClassName="bg-espresso-dark/94 px-6 py-12 text-center sm:px-12 sm:py-16 md:px-16 md:py-20">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-cream sm:text-5xl md:text-6xl">
            Where Coffee Meets{' '}
            <em className="inline-block pb-1 font-normal italic leading-[1.12] text-gold-light">
              Quiet Focus.
            </em>
          </h2>

          <p className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed text-beige">
            Step away from the street rush for your next sprint, reading morning, or unhurried
            espresso tasting. Doors open daily at seven.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              variant="primary"
              icon={CalendarCheck}
              onClick={() => openReservation('day-pass')}
            >
              Reserve a Table
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              icon={BagSimple}
              onClick={() => setIsTrayOpen(true)}
            >
              Open Tasting Tray
            </MagneticButton>
          </div>

          {/* 3-Column Venue Details */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-beige/14 pt-10 text-left md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <MapPin
                weight="light"
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-light"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-sans text-sm font-semibold text-cream">
                  Location
                </h3>
                <p className="mt-2 text-sm text-beige">{CAFE_INFO.addressLine1}</p>
                <p className="text-sm text-beige">{CAFE_INFO.addressLine2}</p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-gold-light transition-colors hover:text-cream cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Address copied</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="regular" className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-y border-beige/12 py-6 md:border-x md:border-y-0 md:px-6 md:py-0">
              <Clock
                weight="light"
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-light"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-sans text-sm font-semibold text-cream">
                  Hours
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-beige tabular-nums">
                  {CAFE_INFO.weekdayHours}
                </p>
                <p className="mt-1 font-mono text-xs leading-relaxed text-beige tabular-nums">
                  {CAFE_INFO.weekendHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:pl-2">
              <Phone
                weight="light"
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-light"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-sans text-sm font-semibold text-cream">
                  Contact
                </h3>
                <a
                  href={`mailto:${CAFE_INFO.email}`}
                  className="mt-2 block text-sm text-beige transition-colors hover:text-gold-light"
                >
                  {CAFE_INFO.email}
                </a>
                <a
                  href="tel:+14158392041"
                  className="mt-1 block font-mono text-xs text-beige tabular-nums transition-colors hover:text-gold-light"
                >
                  {CAFE_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </DoubleBezelCard>
      </div>
    </section>
  );
}
