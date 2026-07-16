# LUMÉ Café & Workspace ☕✨

A cinematic, high-fidelity landing page for a premium boutique coffee lounge and modern remote work hub. Built using React, Vite, Tailwind CSS v4, Framer Motion, and GSAP ScrollTrigger for smooth, immersive animations and rich aesthetics.

---

## 🎨 Design Philosophy & Concept

LUMÉ Café represents a premium blend of two worlds: an artisanal third-wave coffee lounge and a high-productivity workspace tailored for digital nomads, developers, and creatives. 

The website's design utilizes a **dark-luxe aesthetic** centered around espresso tones, cream accents, and soft gold highlights. It leverages **glassmorphism**, micro-animations, custom-designed steam effects, and inertia-based smooth scrolling to create an atmosphere of warmth, sophistication, and focus.

---

## 🚀 Key Features

* **Cinematic Hero Landing (`Hero.jsx`)**: An immersive entry point featuring floating steam effects, subtle particle animations, and a call to action leading into the LUMÉ experience.
* **Curated Digital Menu (`Menu.jsx`)**: An interactive, tab-filtered menu showcasing signature brews (like the *Gold Velvet Latte* and *Midnight Brew Cold Drip*) and artisanal desserts (like the *Pistachio Rose Tart* and *Espresso Tiramisu Dome*).
* **Nomad Workspace Hub (`Workspace.jsx`)**: Displays premium remote work amenities (Gigabit Fiber Internet, power stations, acoustic calm zones, and ergonomic seating) alongside a smooth parallax image reveal.
* **Ambient Atmosphere (`Atmosphere.jsx`)**: A visually descriptive layout highlighting the sensory details of the café—sound, lighting, and smell.
* **Interactive Client Reviews (`Testimonials.jsx`)**: A premium carousel displaying genuine experiences and feedback from digital creators and coffee enthusiasts.
* **Acoustically Guided Page Flow**: Uses **Lenis Smooth Scroll** synchronized with **GSAP ScrollTrigger** for a seamless, scroll-synchronized interactive parallax experience.

---

## 🛠️ Technology Stack

| Technology / Library | Purpose |
| :--- | :--- |
| **React 19** | Modern component-driven UI architecture. |
| **Vite** | Fast, modern frontend build tool with Hot Module Replacement (HMR). |
| **Tailwind CSS v4** | Next-generation utility-first CSS framework with native `@theme` integration. |
| **GSAP & ScrollTrigger** | High-performance, frame-rate independent scroll-linked animations and parallax. |
| **Lenis** | Smooth inertia-based scroll library for desktop and mobile performance. |
| **Framer Motion** | Declarative micro-animations, hover effects, and spring-based transitions. |
| **Lucide React** | Clean, minimalist vector icons representing brand details. |

---

## 🎨 Visual Identity & Theme Config

The design system is fully integrated into the Tailwind CSS v4 `@theme` configuration within `src/index.css`:

### Color Palette
* **Espresso Tones**: 
  * Espresso: `#4A2C2A` (Main Background)
  * Espresso Dark: `#2F1A19` (Sections & Cards)
  * Espresso Light: `#5C3D3B` (Borders & Accents)
* **Warm Accents**:
  * Cream: `#F8F4EC` (Primary Text)
  * Cream Dark: `#EFEBE0` (Secondary Text)
  * Beige: `#DCC7A1` (Sub-headers & Borders)
  * Gold: `#C9A227` (Highlights & Highlights)
  * Gold Light: `#DFBA49` (Hover states)
* **Special Accent**:
  * Forest: `#355E3B` (Vibe highlighting)

### Typography
* **Primary Sans**: `Inter` (Sleek, legible body copy)
* **Display Font**: `Poppins` (Bold, elegant headers)

### Custom Keyframe Animations
* `steam`: Animates coffee vapor scaling and fading upwards.
* `sparkle`: Floats ambient light dots in the background.
* `pulse-gold`: An interactive soft golden shadow pulse.

---

## 📂 Project Directory Structure

```bash
Lumé Café/
├── public/                 # Static assets (Favicons, SVG sprite sheets)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/             # Local images & illustrations
│   │   ├── images/
│   │   │   ├── cafe_ambiance.png
│   │   │   ├── hero_coffee_cup.png
│   │   │   └── workspace_vibe.png
│   │   └── vite.svg
│   ├── components/         # Modular layout components
│   │   ├── Atmosphere.jsx  # Ambiance details
│   │   ├── CTA.jsx         # Visist Us / Call-to-action
│   │   ├── Footer.jsx      # Socials, contact info, hours
│   │   ├── Hero.jsx        # Cinematic landing header
│   │   ├── Menu.jsx        # Interactive filtered menu
│   │   ├── Testimonials.jsx# Review sliders
│   │   └── Workspace.jsx   # Coworking amenities
│   ├── App.css             # Main styling rules
│   ├── App.jsx             # Root layout & Scroll sync (Lenis + GSAP)
│   ├── index.css           # Tailwind configuration & global classes
│   └── main.jsx            # React mounting file
├── index.html              # HTML shell
├── package.json            # Dependencies & Scripts
├── vite.config.js          # Vite compilation config
└── README.md               # Documentation
```

---

## ⚙️ Getting Started & Setup

Follow these steps to run the project locally on your machine:

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) installed on your system.

### 2. Installation
Clone the repository and install the dependencies:
```bash
# Clone the repository
git clone https://github.com/Dashersd/Lume.git

# Navigate into the project folder
cd "Lumé Café"

# Install all npm dependencies
npm install
```

### 3. Run Development Server
Start the local server with hot reload:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for Production
To bundle and optimize the project for a production release:
```bash
npm run build
```

### 5. Preview Production Build
Test the production-ready build locally:
```bash
npm run preview
```

### 6. Linting
Verify code consistency and quality check rules:
```bash
npm run lint
```

---

## ☕ Contact & Location

* **Opening Hours**: Monday - Sunday | 7:00 AM - 10:00 PM
* **Location**: 456 Espresso Boulevard, Nomad District
* **Repository**: [Github Page](https://github.com/Dashersd/Lume)
