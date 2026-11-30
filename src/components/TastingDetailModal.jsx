import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Coffee, Sparkle, X } from '@phosphor-icons/react';
import { useCafe } from '../context/useCafe';
import MagneticButton from './ui/MagneticButton';

const TEMPERATURES = ['Hot', 'Iced'];
const MILK_OPTIONS = ['Oat Milk', 'Whole Milk', 'Almond Milk'];

export default function TastingDetailModal() {
  const { inspectedItem, setInspectedItem, addToTray, setIsTrayOpen } = useCafe();
  const [temperature, setTemperature] = useState('Hot');
  const [milk, setMilk] = useState('Oat Milk');
  const [useFallback, setUseFallback] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inspectedItem) return undefined;

    setTemperature(inspectedItem.id === 'midnight-cold-drip' ? 'Iced' : 'Hot');
    setMilk('Oat Milk');
    setUseFallback(false);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setInspectedItem(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedItem, setInspectedItem]);

  const handleConfirmAdd = () => {
    if (!inspectedItem) return;
    addToTray(inspectedItem, {
      temperature: inspectedItem.customizable ? temperature : 'Fresh',
      milk: inspectedItem.customizable ? milk : null,
    });
    setInspectedItem(null);
    setIsTrayOpen(true);
  };

  return (
    <AnimatePresence>
      {inspectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tasting-modal-title"
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: 'var(--z-modal)' }}
        >
          {/* Warm Deep Roast Scrim (Zero Black) */}
          <motion.button
            type="button"
            aria-label="Close tasting notes"
            onClick={() => setInspectedItem(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-espresso-dark/80 backdrop-blur-md cursor-pointer"
          />

          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-[2rem] bg-espresso-mid p-1.5 ring-1 ring-beige/20 shadow-roast"
          >
            <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] bg-espresso-dark">
              {/* Top Editorial Photo */}
              <div className="relative h-56 w-full overflow-hidden bg-espresso-mid sm:h-64">
                <img
                  src={useFallback ? inspectedItem.fallbackImage : inspectedItem.image}
                  alt={inspectedItem.name}
                  onError={() => setUseFallback(true)}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-espresso-dark via-espresso-dark/20 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setInspectedItem(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-espresso-dark/85 text-cream ring-1 ring-beige/25 transition-colors hover:bg-gold hover:text-espresso-dark cursor-pointer"
                >
                  <X weight="regular" className="h-4 w-4" />
                </button>
              </div>

              {/* Details & Customizer */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 text-xs text-beige-dark">
                  <span className="font-medium text-gold-light">{inspectedItem.tag}</span>
                  <span className="font-mono">{inspectedItem.origin}</span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3
                    id="tasting-modal-title"
                    className="font-display text-3xl font-semibold text-cream sm:text-4xl"
                  >
                    {inspectedItem.name}
                  </h3>
                  <span className="font-mono text-xl font-medium text-gold-light tabular-nums">
                    {inspectedItem.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-beige">{inspectedItem.desc}</p>

                {/* Method & Tasting Notes */}
                <div className="mt-5 grid grid-cols-1 gap-4 rounded-2xl bg-espresso-mid/70 p-4 ring-1 ring-beige/12 sm:grid-cols-2">
                  <div>
                    <div className="text-[11px] font-medium text-beige-dark">Preparation</div>
                    <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-cream">
                      <Coffee weight="regular" className="h-4 w-4 text-gold-light" />
                      <span>{inspectedItem.method}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-beige-dark">Flavor Notes</div>
                    <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-cream">
                      <Sparkle weight="regular" className="h-4 w-4 text-gold-light" />
                      <span>{inspectedItem.tastingNotes.join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Customizer for Drinks */}
                {inspectedItem.customizable ? (
                  <div className="mt-6 space-y-4">
                    <div>
                      <span className="block text-xs font-medium text-beige">Temperature</span>
                      <div className="mt-2 flex gap-2">
                        {TEMPERATURES.map((temp) => (
                          <button
                            key={temp}
                            type="button"
                            onClick={() => setTemperature(temp)}
                            className={[
                              'rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer',
                              temperature === temp
                                ? 'bg-gold text-espresso-dark'
                                : 'bg-espresso-mid text-beige ring-1 ring-beige/18 hover:text-cream',
                            ].join(' ')}
                          >
                            {temp}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-beige">Milk Preference</span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {MILK_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setMilk(opt)}
                            className={[
                              'rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer',
                              milk === opt
                                ? 'bg-gold text-espresso-dark'
                                : 'bg-espresso-mid text-beige ring-1 ring-beige/18 hover:text-cream',
                            ].join(' ')}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="mt-7 flex items-center justify-end gap-3 border-t border-beige/12 pt-5">
                  <button
                    type="button"
                    onClick={() => setInspectedItem(null)}
                    className="rounded-full px-5 py-3 text-xs font-semibold text-beige transition-colors hover:text-cream cursor-pointer"
                  >
                    Close
                  </button>
                  <MagneticButton variant="primary" onClick={handleConfirmAdd}>
                    Add to Tray - {inspectedItem.price}
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
