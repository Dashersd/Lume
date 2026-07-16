import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/hero_coffee_cup.png';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative w-full h-screen bg-black flex flex-col justify-center items-center overflow-hidden px-4 md:px-8"
    >
      {/* Cinematic Spotlight Backdrop */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,_rgba(201,162,39,0.18)_0%,_rgba(0,0,0,0)_60%)] pointer-events-none"
      />

      {/* Centerpiece: Coffee Cup & Spotlight Reveal */}
      <div className="relative flex flex-col justify-center items-center z-10 w-full max-w-4xl mx-auto my-auto">
        
        {/* Soft Spotlight Ray Element */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 0.45, height: '300px' }}
          transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
          className="absolute top-[-200px] w-[1px] bg-gradient-to-b from-white via-gold/40 to-transparent blur-[4px] pointer-events-none"
        />

        {/* Coffee Cup Container */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "brightness(0)" }}
          animate={{ opacity: 1, y: 0, filter: "brightness(1)" }}
          transition={{ duration: 2.0, ease: "easeOut" }}
          className="relative max-w-xs md:max-w-md w-full flex justify-center items-center"
        >
          {/* Subtle animated steam rising from the cup */}
          <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 w-28 h-28 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path className="steam-line-1" d="M40 70 Q 30 50, 45 35 T 35 10" fill="none" stroke="rgba(220,199,161,0.25)" strokeWidth="2.5" strokeLinecap="round" />
              <path className="steam-line-2" d="M50 75 Q 60 55, 45 40 T 55 15" fill="none" stroke="rgba(220,199,161,0.35)" strokeWidth="3" strokeLinecap="round" />
              <path className="steam-line-3" d="M60 70 Q 50 48, 65 33 T 55 8" fill="none" stroke="rgba(220,199,161,0.2)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Coffee cup generated image - size optimized to prevent overflow */}
          <motion.img
            src={heroImage}
            alt="Lumé Specialty Coffee"
            className="w-auto h-auto max-h-[30vh] md:max-h-[42vh] object-contain pointer-events-none drop-shadow-[0_15px_50px_rgba(201,162,39,0.2)]"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
          />

          {/* Golden glow light source behind the cup */}
          <div className="absolute inset-0 bg-radial-gradient from-gold/10 to-transparent blur-3xl pointer-events-none rounded-full w-2/3 h-2/3 mx-auto my-auto -z-10" />
        </motion.div>

        {/* Brand Tagline */}
        <div className="text-center mt-4 md:mt-6">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="text-beige text-xs md:text-sm tracking-[0.35em] uppercase font-medium"
          >
            Lumé Café
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 1.8, ease: "easeOut" }}
            className="text-white text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-wide mt-2 font-display uppercase leading-tight"
          >
            Where Every Cup <span className="text-gold">Shines</span>.
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
