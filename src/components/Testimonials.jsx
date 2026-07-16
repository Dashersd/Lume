import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    name: 'Elena Rostova',
    role: 'Freelance UI/UX Designer',
    quote: 'Finding a café with consistent gigabit fiber and ample outlets is rare. Finding one with coffee this exquisite is a miracle. Lumé is my daily office.',
    stars: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Graduate Student at State University',
    quote: 'The acoustic calm zones are exactly what I need for exam study. The ambient audio is low-volume and soothing, and the espresso blend keeps me going.',
    stars: 5,
  },
  {
    name: 'Sarah Jenkins',
    role: 'Specialty Coffee Consultant',
    quote: 'Their Gold Velvet Latte is a masterpiece, but it’s their Ethiopian Yirgacheffe cold drip that proves their roasting expertise. Highly recommended.',
    stars: 5,
  }
];

export default function Testimonials() {
  useEffect(() => {
    gsap.fromTo(".testimonial-card",
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".testimonials-container",
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      }
    );
  }, []);

  return (
    <section 
      id="testimonials" 
      className="relative w-full bg-cream text-espresso py-24 px-4 md:px-8 flex flex-col items-center overflow-hidden"
    >
      {/* Dynamic background lighting dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-3xl pointer-events-none rounded-full" />

      {/* Header */}
      <div className="text-center max-w-2xl mb-16">
        <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-3">
          Community Voices
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide mb-6 uppercase font-display text-espresso">
          What They Say
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto mb-6" />
      </div>

      {/* Grid Container */}
      <div className="testimonials-container grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl z-10">
        {REVIEWS.map((review, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(74, 44, 42, 0.08)" }}
            className="testimonial-card bg-cream-dark p-8 rounded-3xl border border-espresso/5 flex flex-col justify-between transition-all duration-300 cursor-pointer"
          >
            <div>
              {/* Star Rating */}
              <div className="flex gap-1 mb-5">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-espresso/80 text-sm md:text-base italic font-light leading-relaxed mb-6">
                "{review.quote}"
              </p>
            </div>

            {/* User Bio */}
            <div className="border-t border-espresso/15 pt-5">
              <h4 className="text-base font-extrabold text-espresso font-display uppercase tracking-wide">
                {review.name}
              </h4>
              <p className="text-xs text-gold font-medium mt-0.5">
                {review.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
