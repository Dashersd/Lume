import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MapPin, Phone } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  useEffect(() => {
    gsap.fromTo(".cta-content",
      { opacity: 0, scale: 0.95, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#cta",
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      }
    );
  }, []);

  return (
    <section 
      id="cta" 
      className="relative w-full bg-espresso-dark text-cream py-24 px-4 md:px-8 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Decorative large logo outline in background */}
      <div className="absolute text-[12vw] font-black text-espresso select-none pointer-events-none opacity-40 font-display tracking-widest leading-none z-0">
        LUMÉ
      </div>

      {/* Spotlight ray */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/10 blur-3xl pointer-events-none rounded-full" />

      {/* Main glass box content */}
      <div className="cta-content relative z-10 max-w-4xl w-full text-center glass-panel p-6 md:p-16 rounded-[2.5rem] flex flex-col items-center justify-center shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]">
        
        <span className="text-gold uppercase tracking-[0.35em] text-xs font-semibold block mb-6">
          Visit Us Today
        </span>
        <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tighter mb-8 uppercase max-w-2xl leading-[1.1] md:leading-none">
          Where Coffee Meets <br/>
          <span className="text-gold">Inspiration.</span>
        </h2>
        <p className="text-beige/80 text-base md:text-lg leading-relaxed font-light max-w-[50ch] mb-12">
          Step out of the rush and join us for your next project, study session, or coffee appreciation. We are open every day.
        </p>

        {/* High-end CTA button */}
        <motion.a
          href="#menu"
          whileHover={{ scale: 0.98, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-5 rounded-full bg-gold text-espresso uppercase tracking-widest font-bold text-sm shadow-[0_10px_30px_-10px_rgba(201,162,39,0.5)] hover:bg-white transition-colors duration-300 mb-16"
        >
          Explore Full Menu
        </motion.a>

        {/* Cafe Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl border-t border-beige/15 pt-8 text-left text-xs md:text-sm font-light text-beige/80">
          
          <div className="flex gap-3 items-start">
            <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider mb-1 font-sans">Location</h4>
              <p>42 Golden Ray Boulevard,</p>
              <p>Aesthetic District, CA 90210</p>
            </div>
          </div>

          <div className="flex gap-3 items-start border-y md:border-y-0 md:border-x border-beige/15 py-4 md:py-0 md:px-6">
            <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider mb-1 font-sans">Hours</h4>
              <p>Mon - Fri: 7:00 AM - 8:00 PM</p>
              <p>Sat - Sun: 8:00 AM - 9:00 PM</p>
            </div>
          </div>

          <div className="flex gap-3 items-start md:pl-3">
            <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider mb-1 font-sans">Contact</h4>
              <p>hello@lumecafe.com</p>
              <p>+1 (415) 839-2041</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
