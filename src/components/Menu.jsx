import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MENU_ITEMS = [
  {
    id: 1,
    category: 'brews',
    name: 'Gold Velvet Latte',
    price: '$6.50',
    tag: 'Signature',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    desc: 'Espresso with steamed oat milk, organic honey, and a touch of Madagascar vanilla, finished with a fine gold shimmer dust.',
  },
  {
    id: 2,
    category: 'brews',
    name: 'Midnight Brew Cold Drip',
    price: '$5.75',
    tag: 'Single Origin',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
    desc: 'Slow cold-brewed Ethiopian Yirgacheffe, yielding a light-bodied, highly aromatic cup with citrus and floral notes.',
  },
  {
    id: 3,
    category: 'brews',
    name: 'Espresso Con Panna',
    price: '$4.50',
    tag: 'Classic',
    image: 'https://images.unsplash.com/photo-1510707513701-8378a1ee39aa?auto=format&fit=crop&q=80&w=600',
    desc: 'A double shot of our house espresso blend topped with a dollop of fresh vanilla-bean whipped cream.',
  },
  {
    id: 4,
    category: 'brews',
    name: 'Lumé Cortado',
    price: '$4.75',
    tag: 'Balanced',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=600',
    desc: 'Equal parts double shot espresso and warm micro-foamed milk to cut the acidity while highlighting the chocolate notes.',
  },
  {
    id: 5,
    category: 'desserts',
    name: 'Pistachio Rose Tart',
    price: '$7.50',
    tag: 'Chef Choice',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600',
    desc: 'Rich pistachio cream filling in a crisp sweet pastry shell, infused with organic rosewater and topped with crushed pistachios.',
  },
  {
    id: 6,
    category: 'desserts',
    name: 'Espresso Tiramisu Dome',
    price: '$8.25',
    tag: 'House Made',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600',
    desc: 'Fluffy espresso-soaked sponge layers encased in cream cheese mousse, dusted with dark cocoa powder.',
  },
  {
    id: 7,
    category: 'desserts',
    name: 'Smoked Vanilla Mille-Feuille',
    price: '$8.50',
    tag: 'Artisanal',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600',
    desc: 'Crisp layers of caramelized puff pastry filled with light, wood-smoke-infused Tahitian vanilla pastry cream.',
  },
  {
    id: 8,
    category: 'desserts',
    name: 'Salted Caramel Pecan Eclair',
    price: '$6.75',
    tag: 'Gluten-Free',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    desc: 'Traditional choux pastry filled with salted butter caramel cream, glazed with dark chocolate and roasted pecans.',
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  useEffect(() => {
    // Reveal header on scroll
    gsap.fromTo(".menu-title", 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        scrollTrigger: {
          trigger: ".menu-title",
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Initial grid items load trigger
    ScrollTrigger.batch(".menu-card", {
      start: "top 90%",
      onEnter: (elements) => {
        gsap.fromTo(elements, 
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out", overwrite: "auto" }
        );
      },
      onLeaveBack: (elements) => {
        gsap.set(elements, { opacity: 0, y: 40 });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [activeCategory]);

  return (
    <section 
      id="menu" 
      ref={sectionRef}
      className="relative w-full min-h-screen bg-cream text-espresso py-24 px-4 md:px-8 flex flex-col items-center"
    >
      {/* Decorative floral/coffee elements */}
      <div className="absolute top-10 left-10 w-24 h-24 opacity-5 pointer-events-none border-t-2 border-l-2 border-espresso" />
      <div className="absolute bottom-10 right-10 w-24 h-24 opacity-5 pointer-events-none border-b-2 border-r-2 border-espresso" />

      {/* Header */}
      <div className="text-center max-w-2xl mb-16 menu-title">
        <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-3">
          Our Offerings
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide mb-6 uppercase font-display text-espresso">
          The Menu
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto mb-6" />
        <p className="text-espresso/70 text-sm md:text-base font-light">
          Every cup is brewed with precision, every dessert crafted with patience. Explore our premium 
          roasts and delicate sweet pairings designed to illuminate your day.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-4 mb-12 z-20">
        {['all', 'brews', 'desserts'].map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold border-2 transition-all duration-300 ${
              activeCategory === category
                ? 'bg-espresso text-cream border-espresso shadow-lg'
                : 'bg-transparent text-espresso/80 border-espresso/20 hover:border-espresso hover:text-espresso'
            }`}
          >
            {category === 'all' ? 'All Craftings' : category === 'brews' ? 'Specialty Brews' : 'Artisanal Desserts'}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <motion.div 
        ref={gridRef}
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 15px 30px rgba(201, 162, 39, 0.25)",
                borderColor: "#C9A227"
              }}
              className="menu-card bg-cream-dark rounded-2xl border border-espresso/5 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 group"
            >
              <div>
                {/* Menu Item Image */}
                <div className="w-full h-48 overflow-hidden relative bg-espresso-light">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-gold bg-espresso/90 border border-gold/20 px-2.5 py-1 rounded-md shadow-md">
                      {item.tag}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-base font-extrabold text-espresso font-display uppercase group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="text-base font-bold font-display text-gold pl-2">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[11px] text-espresso/70 leading-relaxed font-light mb-2">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between mt-auto border-t border-espresso/5">
                <span className="text-[9px] uppercase tracking-widest text-espresso/45">
                  {item.category === 'brews' ? 'Hot & Cold' : 'Pastry'}
                </span>
                <span className="text-xs text-gold font-semibold group-hover:underline">Order Fresh</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
