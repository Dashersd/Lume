import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WifiHigh, Plug, Laptop, SpeakerSlash } from '@phosphor-icons/react';
import workspaceImage from '../assets/images/workspace_vibe.png';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: WifiHigh,
    title: 'Gigabit Fiber Internet',
    desc: 'Uncompromising high-speed internet with full café coverage, optimized for seamless video calls, coding, and remote file transfers.',
  },
  {
    icon: Plug,
    title: 'Abundant Power Stations',
    desc: 'Power outlets integrated at every single seat. Charge your laptop, phone, and tablet without hunt-and-seek frustration.',
  },
  {
    icon: SpeakerSlash,
    title: 'Acoustic Calm Zones',
    desc: 'Dedicated sound-dampened quiet spaces and soft instrumental background audio to help you drop into high-focus flow states.',
  },
  {
    icon: Laptop,
    title: 'Ergonomic Seating',
    desc: 'Thoughtfully designed wooden tables, lounge chairs, and stools configured to prevent posture strain during long study or work sessions.',
  }
];

export default function Workspace() {
  const imageContainerRef = useRef(null);
  const zoomImageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Zoom in on image scroll
    gsap.fromTo(zoomImageRef.current,
      { scale: 1.2, yPercent: -5 },
      {
        scale: 1.0,
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      }
    );

    // Stagger feature reveals
    gsap.fromTo(".feature-item",
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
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
      id="workspace" 
      className="relative w-full min-h-screen bg-espresso-dark text-cream py-24 px-4 md:px-8 flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Image wrapper with Parallax zoom */}
        <div 
          ref={imageContainerRef}
          className="lg:col-span-6 relative aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[600px] rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-beige/10"
        >
          <img 
            ref={zoomImageRef}
            src={workspaceImage} 
            alt="Lumé Remote Work Space" 
            className="w-full h-full object-cover filter brightness-90"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-6 left-6 z-10 glass-panel px-5 py-3.5 rounded-2xl border border-beige/15 max-w-[280px]">
            <span className="text-[10px] text-gold uppercase tracking-widest block font-bold mb-1">Weekly pass</span>
            <p className="text-white text-xs font-light">
              Get unlimited fresh coffee and dedicated workspaces. Check-in options available.
            </p>
          </div>
        </div>

        {/* Right Column: Features and detailed text */}
        <div ref={textRef} className="lg:col-span-6 flex flex-col justify-center">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Remote-Work Ready
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide mb-6 uppercase font-display leading-tight">
            Your Creative <br/>
            <span className="text-gold font-light">Second Home</span>
          </h2>
          <p className="text-beige/80 text-sm md:text-base leading-relaxed font-light mb-10">
            Lumé is tailored for the modern digital nomad. We offer a hybrid environment that blends the 
            social warmth of a high-end specialty café with the utility and power of a modern co-working hub.
          </p>

          {/* Staggered Features List */}
          <div className="space-y-6">
            {FEATURES.map((feature, idx) => {
              const IconComp = feature.icon;
              return (
                <div 
                  key={idx}
                  className="feature-item flex gap-4 p-4 rounded-2xl hover:bg-espresso/35 border border-transparent hover:border-beige/5 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 border border-gold/15 flex items-center justify-center group-hover:bg-gold group-hover:text-espresso transition-all duration-300">
                    <IconComp className="w-5 h-5 text-gold group-hover:text-espresso transition-all duration-300" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white font-display mb-1 group-hover:text-gold transition-colors duration-300 uppercase">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-beige/70 leading-relaxed font-light">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
