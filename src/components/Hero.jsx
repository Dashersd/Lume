import React from 'react';
import { motion } from 'framer-motion';
import bgImage from '../assets/images/Back 2.png';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden px-4 md:px-8 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Cinematic Spotlight Backdrop */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,_rgba(201,162,39,0.18)_0%,_rgba(0,0,0,0)_60%)] pointer-events-none"
      />

      {/* Centerpiece: Coffee Cup & Spotlight Reveal */}
      <div className="relative flex flex-col justify-center items-start z-10 w-full max-w-2xl mr-auto ml-4 md:ml-12 lg:ml-24 my-auto">
        
        {/* Soft Spotlight Ray Element */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 0.45, height: '300px' }}
          transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
          className="absolute top-[-200px] w-[1px] bg-gradient-to-b from-white via-gold/40 to-transparent blur-[4px] pointer-events-none"
        />


        {/* Brand Tagline */}
        <div className="text-left mt-4 md:mt-6">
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

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 2.1, ease: "easeOut" }}
            className="text-beige/80 text-sm md:text-base lg:text-lg mt-6 max-w-xl leading-relaxed"
          >
            Experience premium specialty coffee in an environment designed for digital nomads, creatives, and coffee enthusiasts alike.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 2.4, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <a 
              href="#menu" 
              className="px-8 py-3.5 rounded-full bg-gold text-espresso text-sm font-bold tracking-widest hover:bg-white transition-colors duration-300"
            >
              VIEW MENU
            </a>
            <a 
              href="#workspace" 
              className="px-8 py-3.5 rounded-full border border-gold text-gold text-sm font-bold tracking-widest hover:bg-gold hover:text-espresso transition-all duration-300"
            >
              WORKSPACE
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
