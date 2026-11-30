import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { MagnifyingGlass, Plus, SlidersHorizontal, X } from '@phosphor-icons/react';
import { MENU_ITEMS } from '../data/cafeData';
import { useCafe } from '../context/useCafe';
import { Flip, ScrollTrigger, gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';
import DoubleBezelCard from './ui/DoubleBezelCard';

const CATEGORIES = [
  { id: 'all', label: 'All Craftings' },
  { id: 'brews', label: 'Specialty Brews' },
  { id: 'desserts', label: 'Artisanal Desserts' },
];

/**
 * Gapless 12-column editorial bento span calculator.
 * Guarantees every desktop row sums to exactly 12 columns with zero empty cells.
 */
function getBentoSpanClass(index, category, hasSearch) {
  if (hasSearch) {
    return 'md:col-span-6 lg:col-span-4';
  }

  if (category === 'all') {
    // Row 1: 6 + 3 + 3 = 12 | Row 2: 3 + 6 + 3 = 12 | Row 3: 6 + 6 = 12
    const map = [
      'md:col-span-12 lg:col-span-6',
      'md:col-span-6 lg:col-span-3',
      'md:col-span-6 lg:col-span-3',
      'md:col-span-6 lg:col-span-3',
      'md:col-span-12 lg:col-span-6',
      'md:col-span-6 lg:col-span-3',
      'md:col-span-6 lg:col-span-6',
      'md:col-span-6 lg:col-span-6',
    ];
    return map[index] ?? 'md:col-span-6 lg:col-span-6';
  }

  // Category view (4 items): Row 1: 7 + 5 = 12 | Row 2: 5 + 7 = 12
  const catMap = [
    'md:col-span-12 lg:col-span-7',
    'md:col-span-12 lg:col-span-5',
    'md:col-span-12 lg:col-span-5',
    'md:col-span-12 lg:col-span-7',
  ];
  return catMap[index] ?? 'md:col-span-6 lg:col-span-6';
}

export default function Menu() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const tabIndicatorRef = useRef(null);
  const tabRefs = useRef({});
  const flipStateRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [imageFallbacks, setImageFallbacks] = useState({});

  const { addToTray, setInspectedItem } = useCafe();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchable = [
        item.name,
        item.desc,
        item.origin,
        item.tag,
        ...item.tastingNotes,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const categoryCounts = useMemo(
    () => ({
      all: MENU_ITEMS.length,
      brews: MENU_ITEMS.filter((i) => i.category === 'brews').length,
      desserts: MENU_ITEMS.filter((i) => i.category === 'desserts').length,
    }),
    []
  );

  // 1. Initial GSAP ScrollTrigger header & staggered card cascade (scoped cleanly via useGSAP)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.menu-heading', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.menu-heading',
          start: 'top 84%',
          once: true,
        },
      });

      const initialCards = gsap.utils.toArray('.menu-bento-card', gridRef.current);
      if (initialCards.length > 0) {
        gsap.from(initialCards, {
          y: 34,
          opacity: 0,
          duration: 0.72,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  // 2. GSAP sliding gold indicator pill behind active category tab (resize-safe)
  useLayoutEffect(() => {
    const activeTab = tabRefs.current[activeCategory];
    const indicator = tabIndicatorRef.current;
    if (!activeTab || !indicator) return undefined;

    const syncIndicator = (instant = false) => {
      const props = {
        x: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
        opacity: 1,
      };
      if (instant || prefersReducedMotion()) {
        gsap.set(indicator, props);
      } else {
        gsap.to(indicator, {
          ...props,
          duration: 0.45,
          ease: 'power3.out',
        });
      }
    };

    syncIndicator(false);

    const observer = new ResizeObserver(() => syncIndicator(true));
    observer.observe(activeTab);

    return () => observer.disconnect();
  }, [activeCategory]);

  // 3. GSAP Flip smooth physical bento reflow whenever category or search changes
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    if (prefersReducedMotion() || !gridRef.current) {
      ScrollTrigger.refresh();
      return;
    }

    const cards = gridRef.current.querySelectorAll('.menu-bento-card');
    if (cards.length === 0) {
      ScrollTrigger.refresh();
      return;
    }

    Flip.from(state, {
      targets: cards,
      duration: 0.62,
      ease: 'power3.inOut',
      stagger: 0.03,
      absoluteOnLeave: true,
      nested: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.94, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.94,
          duration: 0.3,
          ease: 'power2.in',
        }),
      onComplete: () => {
        // Recalculate downstream pinned ScrollTriggers after grid height changes
        ScrollTrigger.refresh();
      },
    });
  }, [activeCategory, normalizedQuery]);

  const captureFlipBeforeFilter = () => {
    if (!gridRef.current || prefersReducedMotion()) return;
    const cards = gridRef.current.querySelectorAll('.menu-bento-card');
    if (cards.length > 0) {
      flipStateRef.current = Flip.getState(cards, { props: 'opacity' });
    }
  };

  const handleCategoryChange = (nextCategory) => {
    if (nextCategory === activeCategory) return;
    captureFlipBeforeFilter();
    setActiveCategory(nextCategory);
  };

  const handleSearchChange = (value) => {
    captureFlipBeforeFilter();
    setSearchQuery(value);
  };

  const handleImageError = (id) => {
    setImageFallbacks((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-espresso py-28 md:py-36"
    >
      {/* Subtle Ambient Warmth (Zero Black) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 15% 18%, rgba(201, 162, 39, 0.1), transparent 64%), radial-gradient(ellipse 55% 50% at 88% 75%, rgba(47, 26, 25, 0.55), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
        {/* Stacked Editorial Header (No Split-Header, No Eyebrow) */}
        <div className="menu-heading max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-cream sm:text-5xl md:text-6xl">
            Crafted at the{' '}
            <em className="inline-block pb-1 font-normal italic leading-[1.12] text-gold-light">
              Bar & Oven.
            </em>
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-beige">
            Roasted in micro-lots each Monday and paired with small-batch pastries baked at
            dawn. Select any item to inspect tasting notes or add directly to your pickup tray.
          </p>
        </div>

        {/* Interactive Filter Tabs (GSAP Sliding Indicator) + Search Input */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-y border-beige/14 py-5 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="relative inline-flex flex-wrap items-center gap-1.5 rounded-full bg-espresso-dark/65 p-1 ring-1 ring-beige/14"
          >
            {/* GSAP Sliding Active Gold Pill */}
            <span
              ref={tabIndicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-gold shadow-gold-glow opacity-0 will-change-transform"
            />

            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[category.id] = el;
                  }}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category.id)}
                  className={[
                    'relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 cursor-pointer',
                    isSelected ? 'text-espresso-dark' : 'text-beige hover:text-cream',
                  ].join(' ')}
                >
                  <span>{category.label}</span>
                  <span
                    className={[
                      'font-mono text-[11px] tabular-nums',
                      isSelected ? 'text-espresso-dark/80' : 'text-beige-dark',
                    ].join(' ')}
                  >
                    {categoryCounts[category.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Accessible Search Field (WCAG AA Contrast) */}
          <div className="relative w-full md:w-72">
            <label htmlFor="menu-search" className="sr-only">
              Filter menu by name or tasting note
            </label>
            <MagnifyingGlass
              weight="regular"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-beige-dark"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search honey, pistachio, cold..."
              className="w-full rounded-full bg-espresso-dark/85 py-2.5 pr-10 pl-10 text-sm text-cream placeholder:text-beige-dark/80 ring-1 ring-beige/20 transition-all duration-300 focus:bg-espresso-dark focus:ring-gold"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear menu search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-beige hover:text-cream cursor-pointer"
              >
                <X weight="regular" className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Composed Empty State when Search Yields Zero Matches */}
        {filteredItems.length === 0 ? (
          <div className="mt-14">
            <DoubleBezelCard spotlight={false} innerClassName="bg-espresso-dark/80 p-10 text-center md:p-16">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-espresso-light/60 text-gold-light ring-1 ring-beige/18">
                <SlidersHorizontal weight="regular" className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-3xl font-semibold text-cream">
                No matching craftings found
              </h3>
              <p className="mx-auto mt-2 max-w-[44ch] text-sm text-beige">
                We could not find an item matching &ldquo;{searchQuery}&rdquo; in this category.
                Reset your filters to view our full bar and patisserie menu.
              </p>
              <button
                type="button"
                onClick={() => {
                  captureFlipBeforeFilter();
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold tracking-wide text-espresso-dark transition-colors hover:bg-gold-light cursor-pointer"
              >
                Show All Craftings
              </button>
            </DoubleBezelCard>
          </div>
        ) : (
          /* Gapless Asymmetric 12-Column Editorial Bento Grid Driven by GSAP Flip */
          <div
            ref={gridRef}
            className="mt-12 grid grid-cols-1 grid-flow-dense gap-6 md:grid-cols-12"
          >
            {filteredItems.map((item, idx) => {
              const spanClass = getBentoSpanClass(idx, activeCategory, Boolean(normalizedQuery));
              const isWide =
                spanClass.includes('lg:col-span-6') || spanClass.includes('lg:col-span-7');
              const activeSrc = imageFallbacks[item.id] ? item.fallbackImage : item.image;

              return (
                <article
                  key={item.id}
                  data-flip-id={item.id}
                  className={['menu-bento-card', spanClass].join(' ')}
                >
                  <DoubleBezelCard
                    className="h-full"
                    innerClassName="flex h-full flex-col bg-espresso-dark/92"
                  >
                    {/* Clean Photograph Area - Zero Pill Overlays */}
                    <button
                      type="button"
                      onClick={() => setInspectedItem(item)}
                      aria-label={`Inspect tasting notes for ${item.name}`}
                      className={[
                        'group/img relative w-full overflow-hidden bg-espresso-mid text-left cursor-pointer',
                        isWide ? 'h-60 sm:h-68' : 'h-52 sm:h-56',
                      ].join(' ')}
                    >
                      <img
                        src={activeSrc}
                        alt={`${item.name} served at Lumé Café`}
                        loading="lazy"
                        onError={() => handleImageError(item.id)}
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-105 sepia-[0.06] brightness-[0.94] contrast-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-dark/70 via-transparent to-transparent"
                      />
                    </button>

                    {/* Card Body with Aligned Baseline & Pinned Bottom Actions */}
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <div className="flex items-center justify-between gap-2 text-xs text-beige-dark">
                        <span className="font-medium text-gold-light">{item.tag}</span>
                        <span className="font-mono text-[11px]">{item.origin}</span>
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-semibold leading-tight text-cream md:text-[1.7rem]">
                          <button
                            type="button"
                            onClick={() => setInspectedItem(item)}
                            className="text-left transition-colors duration-300 hover:text-gold-light cursor-pointer"
                          >
                            {item.name}
                          </button>
                        </h3>
                        <span className="shrink-0 font-mono text-base font-medium text-gold-light tabular-nums">
                          {item.price}
                        </span>
                      </div>

                      <p className="mt-3 mb-5 text-sm leading-relaxed text-beige">
                        {item.desc}
                      </p>

                      {isWide ? (
                        <div className="mb-5 flex flex-wrap gap-2">
                          {item.tastingNotes.map((note) => (
                            <span
                              key={note}
                              className="rounded-full bg-espresso-mid/90 px-3 py-1 text-[11px] text-beige ring-1 ring-beige/14"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      {/* Pinned Bottom Action Row */}
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-beige/12 pt-5">
                        <button
                          type="button"
                          onClick={() => setInspectedItem(item)}
                          className="text-xs font-medium text-beige underline-offset-4 transition-colors hover:text-cream hover:underline cursor-pointer"
                        >
                          Tasting notes
                        </button>

                        <button
                          type="button"
                          onClick={() => addToTray(item)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-espresso-light/70 px-4 py-2 text-xs font-semibold text-cream ring-1 ring-beige/18 transition-all duration-300 hover:bg-gold hover:text-espresso-dark hover:ring-gold active:scale-[0.97] cursor-pointer"
                        >
                          <Plus weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Tray</span>
                        </button>
                      </div>
                    </div>
                  </DoubleBezelCard>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
