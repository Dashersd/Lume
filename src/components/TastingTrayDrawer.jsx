import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BagSimple, CheckCircle, Minus, Plus, Trash, X } from '@phosphor-icons/react';
import { MENU_ITEMS } from '../data/cafeData';
import { useCafe } from '../context/useCafe';
import MagneticButton from './ui/MagneticButton';

const PICKUP_WINDOWS = ['In 15 min', 'In 30 min', 'At 1:00 PM'];

export default function TastingTrayDrawer() {
  const {
    trayItems,
    traySubtotal,
    isTrayOpen,
    setIsTrayOpen,
    addToTray,
    updateTrayQuantity,
    removeFromTray,
    clearTray,
  } = useCafe();

  const [pickupWindow, setPickupWindow] = useState(PICKUP_WINDOWS[0]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedCode, setConfirmedCode] = useState(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isTrayOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsTrayOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTrayOpen, setIsTrayOpen]);

  const suggestedItems = [MENU_ITEMS[0], MENU_ITEMS[4]];

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (guestName.trim().length < 2) {
      nextErrors.guestName = 'Enter your name for bar pickup.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      nextErrors.guestEmail = 'Enter a valid email address for your receipt.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      const code = `LM-${Math.floor(100 + Math.random() * 899)}`;
      setIsSubmitting(false);
      setConfirmedCode(code);
      clearTray();
    }, 850);
  };

  const resetDrawer = () => {
    setConfirmedCode(null);
    setGuestName('');
    setGuestEmail('');
    setErrors({});
  };

  return (
    <AnimatePresence>
      {isTrayOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tray-drawer-title"
          className="fixed inset-0 flex justify-end"
          style={{ zIndex: 'var(--z-drawer)' }}
        >
          {/* Warm Espresso Scrim (Zero Black) */}
          <motion.button
            type="button"
            aria-label="Close tasting tray"
            onClick={() => setIsTrayOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-espresso-dark/75 backdrop-blur-sm cursor-pointer"
          />

          <motion.aside
            data-lenis-prevent
            initial={reduceMotion ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="glass-drawer relative z-10 flex h-full w-full max-w-md flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-beige/14 px-6 py-5">
              <div className="flex items-center gap-3">
                <BagSimple weight="regular" className="h-5 w-5 text-gold-light" />
                <h2
                  id="tray-drawer-title"
                  className="font-display text-2xl font-semibold text-cream"
                >
                  Tasting Tray
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsTrayOpen(false)}
                aria-label="Close tasting tray"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-light/55 text-cream ring-1 ring-beige/18 transition-colors hover:bg-gold hover:text-espresso-dark cursor-pointer"
              >
                <X weight="regular" className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {confirmedCode ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest/35 text-forest-light ring-1 ring-forest-light/45">
                    <CheckCircle weight="regular" className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-cream">
                    Order received at the bar
                  </h3>
                  <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-beige">
                    Your craftings will be ready {pickupWindow.toLowerCase()}. Present your
                    pickup code at the espresso counter.
                  </p>
                  <div className="mt-6 rounded-2xl bg-espresso-mid px-6 py-4 ring-1 ring-gold/30">
                    <span className="block text-[11px] text-beige-dark">Pickup reference</span>
                    <span className="mt-1 block font-mono text-2xl font-semibold tracking-wider text-gold-light tabular-nums">
                      {confirmedCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={resetDrawer}
                    className="mt-7 rounded-full bg-espresso-light/70 px-6 py-2.5 text-xs font-semibold text-cream ring-1 ring-beige/18 transition-colors hover:bg-gold hover:text-espresso-dark cursor-pointer"
                  >
                    Start another order
                  </button>
                </div>
              ) : isSubmitting ? (
                /* Skeleton Loading State (No Generic Spinner) */
                <div className="space-y-4 py-4" aria-live="polite">
                  <p className="text-xs font-medium text-gold-light">
                    Sending ticket to the espresso bar...
                  </p>
                  {[0, 1, 2].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="relative h-20 overflow-hidden rounded-2xl bg-espresso-mid/80 ring-1 ring-beige/12"
                    >
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-beige/10 to-transparent"
                        style={{ animation: 'skeleton-shimmer 1.2s infinite' }}
                      />
                    </div>
                  ))}
                </div>
              ) : trayItems.length === 0 ? (
                /* Composed Empty State with Quick Pairings */
                <div className="flex flex-col py-4">
                  <div className="rounded-3xl bg-espresso-mid/60 p-6 text-center ring-1 ring-beige/12">
                    <h3 className="font-display text-2xl font-semibold text-cream">
                      Your tray is waiting
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-beige">
                      Select specialty brews or morning pastries from the menu to pre-order for
                      bar pickup.
                    </p>
                  </div>

                  <div className="mt-7">
                    <span className="block text-xs font-medium text-beige-dark">
                      Barista morning pairing
                    </span>
                    <div className="mt-3 space-y-3">
                      {suggestedItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-2xl bg-espresso-mid/75 p-3 ring-1 ring-beige/14"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-display text-lg font-semibold text-cream">
                              {item.name}
                            </div>
                            <div className="font-mono text-xs text-gold-light tabular-nums">
                              {item.price}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToTray(item)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-3.5 py-2 text-xs font-semibold text-espresso-dark transition-colors hover:bg-gold-light cursor-pointer"
                          >
                            <Plus weight="bold" className="h-3.5 w-3.5" />
                            <span>Add</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Active Items + Validated Pickup Form */
                <div className="space-y-6">
                  <ul className="space-y-3">
                    {trayItems.map((item) => (
                      <li
                        key={item.lineKey}
                        className="flex items-start justify-between gap-3 rounded-2xl bg-espresso-mid/75 p-4 ring-1 ring-beige/14"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-display text-xl font-semibold text-cream">
                              {item.name}
                            </h3>
                            <span className="font-mono text-sm text-gold-light tabular-nums">
                              ${(item.priceValue * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-beige-dark">
                            {item.temperature}
                            {item.milk ? `, ${item.milk}` : ''}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-full bg-espresso-dark px-2 py-1 ring-1 ring-beige/16">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => updateTrayQuantity(item.lineKey, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-beige hover:bg-espresso-light hover:text-cream cursor-pointer"
                              >
                                <Minus weight="bold" className="h-3 w-3" />
                              </button>
                              <span className="min-w-5 text-center font-mono text-xs font-semibold text-cream tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => updateTrayQuantity(item.lineKey, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-beige hover:bg-espresso-light hover:text-cream cursor-pointer"
                              >
                                <Plus weight="bold" className="h-3 w-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeFromTray(item.lineKey)}
                              className="p-1.5 text-beige-dark transition-colors hover:text-cream cursor-pointer"
                            >
                              <Trash weight="regular" className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Pickup Timing */}
                  <div>
                    <span className="block text-xs font-medium text-beige">Pickup Window</span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {PICKUP_WINDOWS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPickupWindow(slot)}
                          className={[
                            'rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer',
                            pickupWindow === slot
                              ? 'bg-gold text-espresso-dark'
                              : 'bg-espresso-mid text-beige ring-1 ring-beige/16 hover:text-cream',
                          ].join(' ')}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Guest Checkout Fields (Label ABOVE Input, High Contrast) */}
                  <form id="tray-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="tray-guest-name" className="text-xs font-medium text-cream">
                        Guest name
                      </label>
                      <input
                        id="tray-guest-name"
                        name="guestName"
                        type="text"
                        autoComplete="name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Camille Laurent"
                        className="w-full rounded-xl bg-espresso-dark px-4 py-3 text-sm text-cream placeholder:text-beige-dark/75 ring-1 ring-beige/22 focus:ring-gold"
                      />
                      {errors.guestName ? (
                        <p role="alert" className="text-xs text-gold-light">
                          {errors.guestName}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="tray-guest-email" className="text-xs font-medium text-cream">
                        Email for pickup receipt
                      </label>
                      <input
                        id="tray-guest-email"
                        name="guestEmail"
                        type="email"
                        autoComplete="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="camille@ateliernord.co"
                        className="w-full rounded-xl bg-espresso-dark px-4 py-3 text-sm text-cream placeholder:text-beige-dark/75 ring-1 ring-beige/22 focus:ring-gold"
                      />
                      {errors.guestEmail ? (
                        <p role="alert" className="text-xs text-gold-light">
                          {errors.guestEmail}
                        </p>
                      ) : null}
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Totals & Submit */}
            {trayItems.length > 0 && !confirmedCode && !isSubmitting ? (
              <div className="border-t border-beige/14 bg-espresso-dark/95 px-6 py-5">
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-sm text-beige">Subtotal (pay at bar)</span>
                  <span className="font-mono text-xl font-semibold text-gold-light tabular-nums">
                    ${traySubtotal.toFixed(2)}
                  </span>
                </div>
                <MagneticButton
                  type="submit"
                  variant="primary"
                  className="w-full justify-between"
                  onClick={handlePlaceOrder}
                >
                  Confirm Bar Pickup
                </MagneticButton>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
