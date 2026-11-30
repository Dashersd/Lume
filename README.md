# LUMÉ Café & Workspace

A redesigned, modular landing experience for Lumé Café, pairing small-batch specialty coffee and artisanal patisserie with an acoustically calm remote-work hub. Built with React 19, Vite 8, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Lenis, and Phosphor Icons.

## Design System & Zero-Black Color Scheme

The entire site uses Lumé Café's warm roasted espresso, cream, beige, gold, and botanical forest palette with zero pure black (`#000000`) surfaces or shadows:

- **Espresso Dark**: `#2F1A19` (deep roast surfaces, footer, inner enclosures, tinted shadows)
- **Espresso Mid**: `#3B2220` (workspace & venue tonal shifts)
- **Espresso**: `#4A2C2A` (primary canvas)
- **Espresso Light**: `#5C3D3B` (double-bezel outer shells & elevated highlights)
- **Cream & Cream Dark**: `#F8F4EC` / `#EFEBE0` (primary ink and specular edges)
- **Beige & Beige Dark**: `#DCC7A1` / `#C9B28A` (secondary copy and hairlines)
- **Gold & Gold Light**: `#C9A227` / `#DFBA49` (signature accent and interactive focus states)
- **Forest & Forest Light**: `#355E3B` / `#4D8055` (open-now and confirmation highlights)

### Self-Hosted Typography

- **Display**: `Cormorant Garamond` (matching the Lumé emblem wordmark)
- **Interface & Body**: `Geist Sans`
- **Tabular Figures**: `Geist Mono`

## Architecture & Engineering Highlights

- **GSAP-First Motion Choreography (`src/lib/gsap.js` + `@gsap/react`)**:
  - **Scroll Progress Ribbon (`ScrollProgressRibbon.jsx`)**: Warm gold top hairline driven by `ScrollTrigger` (`scaleX` GPU transform).
  - **Hero Entrance & Depth Parallax (`Hero.jsx`)**: Choreographed `gsap.timeline()` masked headline reveal, clip-path frame unveiling, and scrubbed exit parallax.
  - **Pinned Horizontal Sensory Pan (`Atmosphere.jsx`)**: Word-by-word scrubbed manifesto paired with a desktop `gsap.matchMedia()` pinned horizontal track (`pin: true`, `scrub: 1`) and `containerAnimation` counter-parallax photography.
  - **GSAP Flip Bento Menu (`Menu.jsx`)**: Physical `Flip.getState` / `Flip.from` bento reflow on category and search filtering, GSAP sliding category indicator, and automatic `ScrollTrigger.refresh()` synchronization.
  - **Sticky-Stack Workspace Deck (`Workspace.jsx`)**: Staggered sticky amenity deck with scrubbed scale/depth compression and animated gold spine progress.
  - **Scroll-Velocity Marquee (`RoastMarquee.jsx`)**: Infinite GSAP loop that accelerates and reverses cleanly with scroll velocity via `ScrollTrigger.getVelocity()`.
- **Single-RAF Smooth Scroll (`src/hooks/useSmoothScroll.jsx`)**: Synchronizes Lenis with GSAP `ScrollTrigger` using `gsap.ticker` as the sole frame driver, refreshing triggers once self-hosted fonts finish layout.
- **Observer-Driven Navigation (`src/hooks/useActiveSection.js`)**: Tracks active sections via `IntersectionObserver` with zero scroll event listeners, keeping Framer Motion cleanly isolated for floating drawers, modals, and magnetic button springs.
- **Interactive Cafe Flows (`src/context/CafeContext.jsx`)**:
  - **Tasting Notes Inspector (`TastingDetailModal.jsx`)**: Inspect bean origin, brew method, flavor notes, and customize drink temperature and milk choice.
  - **Tasting Tray Pre-Order Drawer (`TastingTrayDrawer.jsx`)**: Quantity controls, empty-state barista pairing suggestions, pickup window selection, validated form fields, shimmer loading state, and bar pickup reference code.
  - **Seat & Pass Reservation (`ReservationModal.jsx`)**: Book Day Sanctuary, Weekly Nomad, or Acoustic Focus Booth passes across seating zones with validated inputs and confirmation codes.
- **Vendor Code Splitting (`vite.config.js`)**: Splits React, Framer Motion, GSAP/Lenis, and Phosphor Icons into separate cacheable chunks.

## Getting Started

```bash
npm install
npm run dev
```

## Production Verification

```bash
npm run lint
npm run build
npm run preview
```
