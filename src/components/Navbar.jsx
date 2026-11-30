import React, { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { BagSimple, CalendarCheck } from '@phosphor-icons/react';
import LumeLogo from '../assets/icons/Lume cafe.png';
import { NAV_LINKS } from '../data/cafeData';
import { useActiveSection } from '../hooks/useActiveSection';
import { useSmoothScroll } from '../hooks/smoothScrollContext';
import { useCafe } from '../context/useCafe';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const { trayCount, setIsTrayOpen, openReservation } = useCafe();

  const sectionIds = useMemo(() => ['hero', ...NAV_LINKS.map((l) => l.id), 'cta'], []);
  const activeSection = useActiveSection(sectionIds);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 36;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 px-4 pt-4 md:px-6 md:pt-5 pointer-events-none"
        style={{ zIndex: 'var(--z-nav)' }}
      >
        <nav
          aria-label="Primary navigation"
          className={[
            'pointer-events-auto mx-auto flex h-16 max-w-5xl items-center justify-between rounded-full px-3 md:px-4 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
            isScrolled
              ? 'glass-island max-w-4xl'
              : 'bg-espresso-dark/55 backdrop-blur-md border border-beige/14 shadow-roast-soft',
          ].join(' ')}
        >
          {/* Brand Emblem (Original Lumé Logo - Clean Alignment) */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex shrink-0 items-center gap-2 pl-1.5 pr-2 py-1 transition-opacity duration-300 hover:opacity-90"
          >
            <img
              src={LumeLogo}
              alt="Lumé Café Icon"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <span className="font-display text-xl font-bold tracking-[0.14em] text-gold whitespace-nowrap leading-none">
              LUMÉ
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          </a>

          {/* Desktop Single-Line Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'relative rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300',
                    isActive ? 'text-espresso-dark' : 'text-beige hover:text-cream',
                  ].join(' ')}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-gold shadow-gold-glow"
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Interactive Tasting Tray Trigger */}
            <button
              type="button"
              onClick={() => setIsTrayOpen(true)}
              aria-label={`Open tasting tray (${trayCount} items)`}
              className="relative flex h-10 items-center gap-2 rounded-full bg-espresso-light/55 px-3.5 text-sm font-medium text-cream ring-1 ring-beige/18 transition-all duration-300 hover:bg-espresso-light hover:ring-gold/50 active:scale-[0.97] cursor-pointer"
            >
              <BagSimple weight="regular" className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="hidden sm:inline text-xs font-medium tracking-wide">Tray</span>
              <AnimatePresence mode="popLayout">
                {trayCount > 0 ? (
                  <motion.span
                    key={trayCount}
                    initial={reduceMotion ? false : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 font-mono text-[11px] font-semibold text-espresso-dark tabular-nums"
                  >
                    {trayCount}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </button>

            {/* Primary Nav CTA (Desktop) */}
            <button
              type="button"
              onClick={() => openReservation('day-pass')}
              className="hidden md:inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-gold px-4 text-xs font-semibold tracking-wide text-espresso-dark shadow-gold-glow transition-all duration-300 hover:bg-gold-light active:scale-[0.98] cursor-pointer"
            >
              <CalendarCheck weight="regular" className="h-4 w-4" aria-hidden="true" />
              <span>Reserve a Table</span>
            </button>

            {/* Mobile Morphing Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-espresso-light/50 ring-1 ring-beige/18 text-cream md:hidden cursor-pointer"
            >
              <span className="sr-only">Menu</span>
              <span
                className={[
                  'absolute h-[1.5px] w-4.5 rounded-full bg-cream transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]',
                  mobileOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5 rotate-0',
                ].join(' ')}
              />
              <span
                className={[
                  'absolute h-[1.5px] w-4.5 rounded-full bg-cream transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]',
                  mobileOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5 rotate-0',
                ].join(' ')}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Staggered Mobile Overlay (Warm Deep Espresso, Zero Black) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 flex flex-col justify-between bg-espresso-dark/96 backdrop-blur-2xl px-6 pt-28 pb-10 md:hidden"
            style={{ zIndex: 'var(--z-sticky)' }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.45,
                    delay: reduceMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-4xl font-semibold tracking-tight text-cream hover:text-gold-light transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3 border-t border-beige/15 pt-6"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openReservation('day-pass');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 text-sm font-semibold tracking-wide text-espresso-dark shadow-gold-glow"
              >
                <CalendarCheck weight="regular" className="h-4 w-4" aria-hidden="true" />
                <span>Reserve a Table</span>
              </button>
              <p className="text-center text-xs text-beige-dark">
                42 Golden Ray Boulevard, Nomad District
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
