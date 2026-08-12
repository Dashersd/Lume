import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from '@phosphor-icons/react';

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
    gsap.fromTo(".testimonial-item",
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".testimonials-wrapper",
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      }
    );
  }, []);

  return (
    <section 
      id="testimonials" 
      className="relative w-full bg-cream text-espresso py-20 md:py-32 px-4 md:px-12 flex flex-col items-center overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream-dark/50 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 relative z-10 testimonials-wrapper">
        
        {/* Sticky Header Section - Asymmetric Left */}
        <div className="lg:col-span-5 flex flex-col items-start justify-center">
          <div className="sticky top-32">
            <span className="text-gold uppercase tracking-[0.35em] text-xs font-semibold block mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-gold block" />
              Community Voices
            </span>
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-tighter mb-8 uppercase text-espresso leading-[1.1] md:leading-none">
              What They <br className="hidden md:block" /> 
              <span className="text-gold">Say.</span>
            </h2>
            <p className="text-espresso-light text-base leading-relaxed max-w-[40ch] mb-8 font-light">
              Don't just take our word for it. Discover how Lumé Café has transformed the remote work and coffee experience for our vibrant community of creators and professionals.
            </p>
          </div>
        </div>

        {/* Masonry/Asymmetric Right Section */}
        <div className="lg:col-span-7 flex flex-col gap-8 md:gap-12">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className={`testimonial-item bg-white p-6 md:p-12 rounded-[2rem] border border-espresso/5 flex flex-col justify-between transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(74,44,42,0.1)] hover:-translate-y-1 ${idx % 2 === 1 ? 'lg:ml-16' : 'lg:mr-16'}`}
            >
              <div>
                {/* Star Rating */}
                <div className="flex gap-1.5 mb-6">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} weight="fill" className="w-5 h-5 text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-espresso/90 text-lg md:text-xl font-light leading-relaxed mb-10 tracking-tight">
                  "{review.quote}"
                </p>
              </div>

              {/* User Bio */}
              <div className="border-t border-espresso/10 pt-6 flex items-center justify-between">
                <div>
                  <h4 className="text-sm md:text-base font-bold text-espresso tracking-wide uppercase">
                    {review.name}
                  </h4>
                  <p className="text-xs text-gold mt-1 font-medium tracking-wide uppercase">
                    {review.role}
                  </p>
                </div>
                {/* Minimalist Quote Icon Accent */}
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold text-2xl font-serif leading-none italic">
                  ”
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
