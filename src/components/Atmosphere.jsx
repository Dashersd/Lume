import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ambianceImage from '../assets/images/cafe_ambiance.png';

gsap.registerPlugin(ScrollTrigger);

export default function Atmosphere() {
  const containerRef = useRef(null);
  const bgImageRef = useRef(null);
  const textContentRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const bgImage = bgImageRef.current;
    const textContent = textContentRef.current;

    // Background parallax & zoom animation
    const bgTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    bgTimeline.fromTo(bgImage, 
      { scale: 1.15, yPercent: -10 },
      { scale: 1.0, yPercent: 10, ease: "none" }
    );

    // Text content gradual reveal
    gsap.fromTo(textContent,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: textContent,
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section 
      id="atmosphere" 
      ref={containerRef}
      className="relative w-full min-h-screen bg-espresso overflow-hidden flex items-center justify-center py-20 px-4 md:px-8"
    >
      {/* Parallax Background Visual */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img 
          ref={bgImageRef}
          src={ambianceImage} 
          alt="Lumé Café Ambiance" 
          className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-50"
        />
        {/* Soft golden overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-espresso-dark pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-espresso pointer-events-none" />
      </div>

      {/* Floating Sparkles Overlay */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-[15%] left-[20%] w-2 h-2 rounded-full bg-gold/45 sparkle-slow" />
        <div className="absolute top-[35%] left-[75%] w-3 h-3 rounded-full bg-gold/30 sparkle-mid" />
        <div className="absolute top-[60%] left-[10%] w-1.5 h-1.5 rounded-full bg-gold/50 sparkle-fast" />
        <div className="absolute top-[75%] left-[60%] w-2.5 h-2.5 rounded-full bg-gold/40 sparkle-slow" />
        <div className="absolute top-[45%] left-[45%] w-2 h-2 rounded-full bg-white/35 sparkle-mid" />
      </div>

      {/* Content Container */}
      <div 
        ref={textContentRef}
        className="relative z-20 max-w-4xl w-full text-center glass-panel px-6 md:px-12 py-10 md:py-16 rounded-3xl border border-beige/10"
      >
        <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
          The Atmosphere
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide mb-6 uppercase font-display leading-tight">
          Crafting a Sanctuary <br/>
          <span className="text-gold font-light">for the Senses</span>
        </h2>
        <p className="text-beige text-base md:text-lg leading-relaxed font-light max-w-2xl mx-auto mb-8">
          At Lumé, we believe café environment is as essential as the roast. Our space combines 
          warm, minimalist architecture with rich natural textures, curated acoustics, and soft 
          golden lighting designed to nurture creativity, conversation, and quiet moments.
        </p>

        {/* Live Indicator Stats */}
        <div className="grid grid-cols-3 gap-4 border-t border-beige/15 pt-8 max-w-xl mx-auto">
          <div className="text-center">
            <div className="text-gold text-2xl md:text-3xl font-bold font-display">24°C</div>
            <div className="text-beige/65 text-xs tracking-wider uppercase mt-1">Perfect Warmth</div>
          </div>
          <div className="text-center border-x border-beige/15">
            <div className="text-gold text-2xl md:text-3xl font-bold font-display">Acoustic</div>
            <div className="text-beige/65 text-xs tracking-wider uppercase mt-1">Calm Vibe</div>
          </div>
          <div className="text-center">
            <div className="text-gold text-2xl md:text-3xl font-bold font-display">Organic</div>
            <div className="text-beige/65 text-xs tracking-wider uppercase mt-1">Materials</div>
          </div>
        </div>
      </div>
    </section>
  );
}
