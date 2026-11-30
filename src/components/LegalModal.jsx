import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from '@phosphor-icons/react';
import { useCafe } from '../context/useCafe';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Lumé Café collects only the name and email address you enter when pre-ordering at the bar or reserving a workspace seat. We use this information solely to prepare your drinks, confirm your table, and send receipts.',
      'We do not sell guest contact details or share reservation logs with third-party data brokers. To request removal of any past booking record, email hello@lumecafe.com.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'Workspace passes and acoustic booth bookings hold your seat for 20 minutes past your chosen arrival time. If your schedule shifts, notify the bar team to move your window at no charge.',
      'Quiet zones maintain a 42 dB courtesy guideline. Voice calls are welcomed inside private focus booths and along the front window bar.',
    ],
  },
};

export default function LegalModal() {
  const { legalDoc, setLegalDoc } = useCafe();

  useEffect(() => {
    if (!legalDoc) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDoc, setLegalDoc]);

  const doc = legalDoc ? LEGAL_COPY[legalDoc] : null;

  return (
    <AnimatePresence>
      {doc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: 'var(--z-modal)' }}
        >
          <motion.button
            type="button"
            aria-label="Close legal notice"
            onClick={() => setLegalDoc(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-espresso-dark/80 backdrop-blur-md cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-[2rem] bg-espresso-light/35 p-1.5 ring-1 ring-beige/20 shadow-roast"
          >
            <div className="rounded-[calc(2rem-0.375rem)] bg-espresso-dark p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-beige/14 pb-4">
                <h2
                  id="legal-modal-title"
                  className="font-display text-3xl font-semibold text-cream"
                >
                  {doc.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close legal dialog"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-mid text-cream ring-1 ring-beige/18 transition-colors hover:bg-gold hover:text-espresso-dark cursor-pointer"
                >
                  <X weight="regular" className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-beige">
                {doc.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
