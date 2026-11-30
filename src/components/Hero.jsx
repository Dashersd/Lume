import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import bgImage from '../assets/images/Back 2.png';
import { useSmoothScroll } from '../hooks/smoothScrollContext';

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const yImage = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (event, target) => {
    event.preventDefault();
    scrollTo(target);
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100dvh] flex flex-col md:flex-row justify-center items-center overflow-hidden bg-espresso"
    >
      {/* Background Image Container - Split to the right on desktop */}
      <motion.div
        style={{ y: yImage }}
        className="absolute inset-0 md:left-1/3 md:w-2/3 h-full overflow-hidden"
      >
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-[1.02]"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        {/* Soft gradient fade masking the image edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/50 to-transparent md:block hidden pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-espresso/50 to-espresso md:hidden pointer-events-none" />
      </motion.div>

      {/* Cinematic Spotlight Backdrop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,_rgba(201,162,39,0.12)_0%,_transparent_50%)] pointer-events-none"
      />

      {/* Content Centerpiece: Left Aligned Asymmetric */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center items-start mt-20 md:mt-0">
        <div className="max-w-2xl">
          {/* Brand Tagline */}
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-beige text-xs md:text-sm tracking-[0.35em] uppercase font-semibold mb-6 flex items-center gap-3"
          >
            <span className="w-10 h-[1px] bg-beige block" />
            Lumé Café
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-cream text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.1] md:leading-none uppercase"
          >
            Where <br />
            Every Cup <br />
            <span className="text-gold relative inline-block">
              Shines.
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 1.2, ease: 'easeOut' }}
                className="absolute -bottom-2 left-0 w-full h-[3px] bg-gold origin-left"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-beige/80 text-base md:text-lg lg:text-xl mt-8 max-w-[50ch] leading-relaxed font-light"
          >
            Experience premium specialty coffee in an environment designed for digital nomads,
            creatives, and coffee enthusiasts alike.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-12 w-full sm:w-auto"
          >
            <motion.a
              whileHover={{ scale: 0.98 }}
              whileTap={{ scale: 0.95 }}
              href="#menu"
              onClick={(e) => handleAnchor(e, '#menu')}
              className="px-8 py-4 rounded-full bg-gold text-espresso text-sm font-bold tracking-widest hover:bg-cream transition-colors duration-300 shadow-[0_10px_30px_-10px_rgba(201,162,39,0.5)] text-center w-full sm:w-auto"
            >
              VIEW MENU
            </motion.a>
            <motion.a
              whileHover={{ scale: 0.98, backgroundColor: 'rgba(201,162,39,0.1)' }}
              whileTap={{ scale: 0.95 }}
              href="#workspace"
              onClick={(e) => handleAnchor(e, '#workspace')}
              className="px-8 py-4 rounded-full border border-gold/30 text-gold text-sm font-bold tracking-widest transition-all duration-300 text-center w-full sm:w-auto"
            >
              WORKSPACE
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
