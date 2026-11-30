import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle } from '@phosphor-icons/react';

import { SmoothScrollProvider } from './hooks/useSmoothScroll';
import { CafeProvider } from './context/CafeContext';
import { useCafe } from './context/useCafe';

import FilmGrain from './components/ui/FilmGrain';
import ScrollProgressRibbon from './components/ui/ScrollProgressRibbon';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Atmosphere from './components/Atmosphere';
import Menu from './components/Menu';
import Workspace from './components/Workspace';
import RoastMarquee from './components/RoastMarquee';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import TastingDetailModal from './components/TastingDetailModal';
import TastingTrayDrawer from './components/TastingTrayDrawer';
import ReservationModal from './components/ReservationModal';
import LegalModal from './components/LegalModal';

function ToastBanner() {
  const { toastMessage } = useCafe();

  return (
    <AnimatePresence>
      {toastMessage ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 glass-island flex items-center gap-2.5 rounded-full px-5 py-3 text-xs font-medium text-cream"
          style={{ zIndex: 'var(--z-modal)' }}
        >
          <CheckCircle weight="fill" className="h-4 w-4 text-gold-light" aria-hidden="true" />
          <span>{toastMessage}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <CafeProvider>
        <div className="relative min-h-[100dvh] bg-espresso text-cream font-sans">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <FilmGrain />
          <ScrollProgressRibbon />
          <Navbar />

          <main id="main-content" className="w-full max-w-full overflow-x-clip">
            <Hero />
            <Atmosphere />
            <Menu />
            <Workspace />
            <RoastMarquee />
            <Testimonials />
            <CTA />
          </main>

          <Footer />

          {/* Interactive Overlays */}
          <TastingDetailModal />
          <TastingTrayDrawer />
          <ReservationModal />
          <LegalModal />
          <ToastBanner />
        </div>
      </CafeProvider>
    </SmoothScrollProvider>
  );
}
