import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarCheck, CheckCircle, X } from '@phosphor-icons/react';
import { WORKSPACE_PASSES } from '../data/cafeData';
import { useCafe } from '../context/useCafe';
import MagneticButton from './ui/MagneticButton';

const SEATING_ZONES = ['Window Bar', 'Acoustic Calm Zone', 'Garden Table'];
const ARRIVAL_TIMES = ['8:30 AM', '10:30 AM', '1:30 PM', '4:00 PM'];

export default function ReservationModal() {
  const { reservationState, closeReservation } = useCafe();
  const { isOpen, presetPass } = reservationState;
  const reduceMotion = useReducedMotion();

  const [selectedPass, setSelectedPass] = useState(presetPass);
  const [zone, setZone] = useState(SEATING_ZONES[1]);
  const [timeSlot, setTimeSlot] = useState(ARRIVAL_TIMES[0]);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [bookingRef, setBookingRef] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    setSelectedPass(presetPass || WORKSPACE_PASSES[0].id);
    setBookingRef(null);
    setErrors({});

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeReservation();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, presetPass, closeReservation]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (guestName.trim().length < 2) {
      nextErrors.guestName = 'Enter the name for your reservation.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      nextErrors.guestEmail = 'Enter a valid email address for confirmation.';
    }
    if (!date) {
      nextErrors.date = 'Choose a reservation date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSaving(true);

    window.setTimeout(() => {
      setIsSaving(false);
      setBookingRef(`RES-${Math.floor(1000 + Math.random() * 8999)}`);
    }, 800);
  };

  const passDetails =
    WORKSPACE_PASSES.find((p) => p.id === selectedPass) ?? WORKSPACE_PASSES[0];

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: 'var(--z-modal)' }}
        >
          {/* Warm Deep Roast Backdrop (Zero Black) */}
          <motion.button
            type="button"
            aria-label="Close reservation dialog"
            onClick={closeReservation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-espresso-dark/80 backdrop-blur-md cursor-pointer"
          />

          <motion.div
            data-lenis-prevent
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-espresso-light/35 p-1.5 ring-1 ring-beige/20 shadow-roast"
          >
            <div className="rounded-[calc(2rem-0.375rem)] bg-espresso-dark p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-beige/14 pb-5">
                <div>
                  <div className="flex items-center gap-2 text-gold-light">
                    <CalendarCheck weight="regular" className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-medium">Table & Workspace Booking</span>
                  </div>
                  <h2
                    id="reservation-modal-title"
                    className="mt-1.5 font-display text-3xl font-semibold text-cream"
                  >
                    Reserve Your Seat
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeReservation}
                  aria-label="Close reservation dialog"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-mid text-cream ring-1 ring-beige/18 transition-colors hover:bg-gold hover:text-espresso-dark cursor-pointer"
                >
                  <X weight="regular" className="h-4 w-4" />
                </button>
              </div>

              {bookingRef ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/35 text-forest-light ring-1 ring-forest-light/45">
                    <CheckCircle weight="regular" className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-cream">
                    Seat held for {guestName}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[38ch] text-sm leading-relaxed text-beige">
                    {passDetails.name} in our {zone} on {date} at {timeSlot}. Check in with our
                    bar host upon arrival.
                  </p>
                  <div className="mx-auto mt-6 inline-block rounded-2xl bg-espresso-mid px-6 py-3.5 ring-1 ring-gold/30">
                    <span className="block text-[11px] text-beige-dark">Reservation ID</span>
                    <span className="mt-0.5 block font-mono text-xl font-semibold text-gold-light tabular-nums">
                      {bookingRef}
                    </span>
                  </div>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={closeReservation}
                      className="rounded-full bg-gold px-6 py-3 text-xs font-semibold text-espresso-dark transition-colors hover:bg-gold-light cursor-pointer"
                    >
                      Return to Lumé Café
                    </button>
                  </div>
                </div>
              ) : isSaving ? (
                <div className="space-y-4 py-8" aria-live="polite">
                  <p className="text-xs font-medium text-gold-light">
                    Checking seat availability in {zone}...
                  </p>
                  {[0, 1].map((idx) => (
                    <div
                      key={idx}
                      className="relative h-16 overflow-hidden rounded-2xl bg-espresso-mid ring-1 ring-beige/12"
                    >
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-beige/10 to-transparent"
                        style={{ animation: 'skeleton-shimmer 1.2s infinite' }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Pass Selection */}
                  <div>
                    <span className="block text-xs font-medium text-cream">Pass or Experience</span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {WORKSPACE_PASSES.map((pass) => (
                        <button
                          key={pass.id}
                          type="button"
                          onClick={() => setSelectedPass(pass.id)}
                          className={[
                            'rounded-2xl p-3 text-left transition-all duration-300 cursor-pointer',
                            selectedPass === pass.id
                              ? 'bg-gold text-espresso-dark'
                              : 'bg-espresso-mid text-cream ring-1 ring-beige/16 hover:ring-gold/45',
                          ].join(' ')}
                        >
                          <div className="text-xs font-semibold">{pass.name}</div>
                          <div
                            className={[
                              'mt-1 font-mono text-sm font-medium tabular-nums',
                              selectedPass === pass.id ? 'text-espresso-dark' : 'text-gold-light',
                            ].join(' ')}
                          >
                            {pass.price}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Seating Zone */}
                  <div>
                    <span className="block text-xs font-medium text-cream">Seating Zone</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SEATING_ZONES.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setZone(option)}
                          className={[
                            'rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
                            zone === option
                              ? 'bg-cream text-espresso-dark'
                              : 'bg-espresso-mid text-beige ring-1 ring-beige/16 hover:text-cream',
                          ].join(' ')}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Time Row */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="res-date" className="text-xs font-medium text-cream">
                        Date
                      </label>
                      <input
                        id="res-date"
                        name="date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl bg-espresso-mid px-4 py-2.5 text-sm text-cream ring-1 ring-beige/22 focus:ring-gold"
                      />
                      {errors.date ? (
                        <p role="alert" className="text-xs text-gold-light">
                          {errors.date}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-medium text-cream">Arrival Time</span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {ARRIVAL_TIMES.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={[
                              'rounded-xl py-2 font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer',
                              timeSlot === slot
                                ? 'bg-gold text-espresso-dark'
                                : 'bg-espresso-mid text-beige ring-1 ring-beige/16 hover:text-cream',
                            ].join(' ')}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Guest Name & Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="res-name" className="text-xs font-medium text-cream">
                        Your name
                      </label>
                      <input
                        id="res-name"
                        name="guestName"
                        type="text"
                        autoComplete="name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Kenji Takahashi"
                        className="w-full rounded-xl bg-espresso-mid px-4 py-2.5 text-sm text-cream placeholder:text-beige-dark/75 ring-1 ring-beige/22 focus:ring-gold"
                      />
                      {errors.guestName ? (
                        <p role="alert" className="text-xs text-gold-light">
                          {errors.guestName}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="res-email" className="text-xs font-medium text-cream">
                        Email address
                      </label>
                      <input
                        id="res-email"
                        name="guestEmail"
                        type="email"
                        autoComplete="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="kenji@kotospatial.jp"
                        className="w-full rounded-xl bg-espresso-mid px-4 py-2.5 text-sm text-cream placeholder:text-beige-dark/75 ring-1 ring-beige/22 focus:ring-gold"
                      />
                      {errors.guestEmail ? (
                        <p role="alert" className="text-xs text-gold-light">
                          {errors.guestEmail}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 border-t border-beige/14 pt-5">
                    <button
                      type="button"
                      onClick={closeReservation}
                      className="rounded-full px-5 py-3 text-xs font-semibold text-beige transition-colors hover:text-cream cursor-pointer"
                    >
                      Cancel
                    </button>
                    <MagneticButton type="submit" variant="primary" icon={CalendarCheck}>
                      Confirm Reservation
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
