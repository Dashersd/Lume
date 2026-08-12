import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { List as MenuIcon, X } from '@phosphor-icons/react';
import LumeLogo from './assets/icons/Lume cafe.png';

import Hero from './components/Hero';
import Atmosphere from './components/Atmosphere';
import Menu from './components/Menu';
import Workspace from './components/Workspace';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false, // Native touch scrolling for performance on mobile
    });

    // 2. Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // 3. Monitor scroll to change Navbar visual state
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Handle anchor link clicks for smooth scrolling via Lenis
    const anchors = document.querySelectorAll('a[href^="#"]');
    const handleAnchorClick = (e) => {
      const target = e.currentTarget.getAttribute('href');
      if (target && target.startsWith('#') && target.length > 1) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80 });
      }
    };
    anchors.forEach(anchor => anchor.addEventListener('click', handleAnchorClick));

    // 4. RAF Loop
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Clean up
    return () => {
      anchors.forEach(anchor => anchor.removeEventListener('click', handleAnchorClick));
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-espresso text-cream font-sans">
      
      {/* Floating Premium Navbar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12 flex justify-between items-center ${
          isScrolled 
            ? 'glass-panel shadow-[0_10px_30px_rgba(0,0,0,0.3)] border-b border-beige/10 backdrop-blur-md' 
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3">
          <img src={LumeLogo} alt="Lumé Café Icon" className="h-10 md:h-12 object-contain scale-150 origin-right mr-2" />
          <span className="text-xl font-bold tracking-widest text-gold font-display">LUMÉ</span>
          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold">
          <a href="#atmosphere" className="hover:text-gold transition-colors duration-300">Ambiance</a>
          <a href="#menu" className="hover:text-gold transition-colors duration-300">Menu</a>
          <a href="#workspace" className="hover:text-gold transition-colors duration-300">Workspace</a>
          <a href="#testimonials" className="hover:text-gold transition-colors duration-300">Reviews</a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a 
            href="#cta" 
            className="px-6 py-2.5 rounded-full bg-gold text-espresso text-xs uppercase tracking-widest font-bold shadow-lg hover:bg-gold-light transition-all duration-300"
          >
            Visit Us
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-beige hover:text-gold transition-colors duration-300 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <div 
        className={`fixed inset-0 z-40 bg-espresso-dark/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8 text-lg uppercase tracking-[0.2em] font-display transition-all duration-500 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <a 
          href="#atmosphere" 
          onClick={() => setMobileMenuOpen(false)}
          className="hover:text-gold transition-colors"
        >
          Ambiance
        </a>
        <a 
          href="#menu" 
          onClick={() => setMobileMenuOpen(false)}
          className="hover:text-gold transition-colors"
        >
          Menu
        </a>
        <a 
          href="#workspace" 
          onClick={() => setMobileMenuOpen(false)}
          className="hover:text-gold transition-colors"
        >
          Workspace
        </a>
        <a 
          href="#testimonials" 
          onClick={() => setMobileMenuOpen(false)}
          className="hover:text-gold transition-colors"
        >
          Reviews
        </a>
        <a 
          href="#cta" 
          onClick={() => setMobileMenuOpen(false)}
          className="px-8 py-3 rounded-full bg-gold text-espresso text-sm font-bold tracking-widest mt-4"
        >
          Visit Us
        </a>
      </div>

      {/* Cinematic Main Layout Sections */}
      <main>
        <Hero />
        <Atmosphere />
        <Menu />
        <Workspace />
        <Testimonials />
        <CTA />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
