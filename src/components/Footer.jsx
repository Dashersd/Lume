import React from 'react';
import { ArrowUp, FacebookLogo, InstagramLogo, XLogo } from '@phosphor-icons/react';
import LumeLogo from '../assets/icons/Lume cafe.png';
import { NAV_LINKS } from '../data/cafeData';
import { useSmoothScroll } from '../hooks/smoothScrollContext';
import { useCafe } from '../context/useCafe';

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const { setLegalDoc } = useCafe();

  const handleLinkClick = (event, target) => {
    event.preventDefault();
    scrollTo(target);
  };

  return (
    <footer className="w-full border-t border-beige/14 bg-espresso-dark text-beige">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand Signature (Original Lumé Logo - Clean Alignment) */}
          <div className="flex items-center gap-3.5">
            <img
              src={LumeLogo}
              alt="Lumé Café Icon"
              className="h-16 w-16 md:h-20 md:w-20 shrink-0 object-contain"
            />
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2.5">
                <span className="font-display text-2xl font-bold tracking-[0.14em] text-gold leading-none">
                  LUMÉ CAFÉ
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-xs tracking-wide text-beige-dark">
                Where Every Cup Shines.
              </p>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="text-beige transition-colors duration-300 hover:text-gold-light"
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, `#${link.id}`)}
                className="text-beige transition-colors duration-300 hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top Pill */}
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 rounded-full bg-espresso-mid px-4 py-2.5 text-xs font-medium text-cream ring-1 ring-beige/18 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold active:scale-[0.97] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp weight="regular" className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="flex flex-col items-start justify-between gap-5 border-t border-beige/12 pt-8 text-xs text-beige-dark sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <span>© {new Date().getFullYear()} Lumé Café. All rights reserved.</span>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="underline-offset-4 transition-colors hover:text-cream hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="underline-offset-4 transition-colors hover:text-cream hover:underline cursor-pointer"
            >
              Terms of Service
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Lumé Café on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-mid text-cream ring-1 ring-beige/16 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold"
            >
              <InstagramLogo weight="regular" className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Lumé Café on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-mid text-cream ring-1 ring-beige/16 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold"
            >
              <FacebookLogo weight="regular" className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Lumé Café on X"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-mid text-cream ring-1 ring-beige/16 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold"
            >
              <XLogo weight="regular" className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
