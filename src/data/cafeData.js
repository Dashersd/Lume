import ambianceImage from '../assets/images/cafe_ambiance.png';
import backgroundCupImage from '../assets/images/Background.png';
import glowingCupImage from '../assets/images/Back 2.png';
import heroCupImage from '../assets/images/hero_coffee_cup.png';
import workspaceImage from '../assets/images/workspace_vibe.png';

export const ASSETS = {
  ambianceImage,
  backgroundCupImage,
  glowingCupImage,
  heroCupImage,
  workspaceImage,
};

export const NAV_LINKS = [
  { id: 'atmosphere', label: 'Ambiance' },
  { id: 'menu', label: 'Menu' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'testimonials', label: 'Reviews' },
];

export const SENSORY_CHAPTERS = [
  {
    id: 'light',
    title: 'Golden Daylight',
    metric: '24°C',
    metricLabel: 'Interior warmth',
    summary:
      'Filtered amber sunlight across natural cedar beams and warm plaster walls softens screen glare throughout the afternoon.',
    image: ambianceImage,
    alt: 'Sunlit cedar wood interior of Lumé Café with potted greenery and warm espresso counter',
  },
  {
    id: 'aroma',
    title: 'Small-Batch Roast',
    metric: '100%',
    metricLabel: 'Single-origin lots',
    summary:
      'Washed Ethiopian and Colombian harvests roasted weekly in micro-lots fill the bar with notes of toasted hazelnut and bergamot.',
    image: backgroundCupImage,
    alt: 'Freshly poured latte art in warm stoneware cup beside roasted coffee beans on oak',
  },
  {
    id: 'acoustics',
    title: 'Acoustic Stillness',
    metric: '42 dB',
    metricLabel: 'Quiet zone ceiling',
    summary:
      'Timber acoustic baffles and warm analog vinyl playlists hold ambient sound at a steady murmur built for deep thought.',
    image: glowingCupImage,
    alt: 'Warm backlit espresso cup with rising steam resting on a carved wood coaster',
  },
];

export const MENU_ITEMS = [
  {
    id: 'gold-velvet-latte',
    category: 'brews',
    dietary: 'oat-friendly',
    featured: true,
    name: 'Gold Velvet Latte',
    price: '$6.50',
    priceValue: 6.5,
    tag: 'Signature',
    origin: 'Huila, Colombia',
    method: 'Double Ristretto + Micro-foam',
    tastingNotes: ['Wildflower Honey', 'Madagascar Vanilla', 'Toasted Oat'],
    customizable: true,
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=85&w=900',
    fallbackImage: heroCupImage,
    desc: 'Double house espresso folded into velvety oat milk, raw blossom honey, and Madagascar vanilla bean with delicate gold shimmer.',
  },
  {
    id: 'midnight-cold-drip',
    category: 'brews',
    dietary: 'dairy-free',
    featured: false,
    name: 'Yirgacheffe Cold Drip',
    price: '$5.75',
    priceValue: 5.75,
    tag: 'Single Origin',
    origin: 'Gedeb, Ethiopia',
    method: '14-Hour Slow Tower Drip',
    tastingNotes: ['Bergamot Zest', 'Jasmine', 'Cacao Nib'],
    customizable: true,
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=85&w=900',
    fallbackImage: glowingCupImage,
    desc: 'Slow-extracted Ethiopian Yirgacheffe poured over hand-cut crystal ice for a floral, tea-like finish.',
  },
  {
    id: 'espresso-con-panna',
    category: 'brews',
    dietary: 'classic',
    featured: false,
    name: 'Espresso Con Panna',
    price: '$4.50',
    priceValue: 4.5,
    tag: 'Classic',
    origin: 'Antigua, Guatemala',
    method: '9-Bar House Blend',
    tastingNotes: ['Roasted Almond', 'Dark Cocoa', 'Sweet Cream'],
    customizable: false,
    image: glowingCupImage,
    fallbackImage: glowingCupImage,
    desc: 'Syrupy double shot of our signature espresso crowned with lightly whipped Tahitian vanilla cream.',
  },
  {
    id: 'lume-cortado',
    category: 'brews',
    dietary: 'oat-friendly',
    featured: false,
    name: 'Lumé Cortado',
    price: '$4.75',
    priceValue: 4.75,
    tag: 'Balanced',
    origin: 'Cerrado, Brazil',
    method: 'Equal Espresso & Steamed Milk',
    tastingNotes: ['Caramelized Sugar', 'Hazelnut', 'Milk Chocolate'],
    customizable: true,
    image:
      'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=85&w=900',
    fallbackImage: backgroundCupImage,
    desc: 'Equal parts rich double espresso and silky warm milk to soften brightness and foreground cocoa sweetness.',
  },
  {
    id: 'pistachio-rose-tart',
    category: 'desserts',
    dietary: 'house-pastry',
    featured: true,
    name: 'Pistachio Rose Tart',
    price: '$7.50',
    priceValue: 7.5,
    tag: 'Chef Choice',
    origin: 'Bronte Pistachios',
    method: 'Baked Daily at 6:00 AM',
    tastingNotes: ['Roasted Pistachio', 'Damask Rose', 'Salted Sablé'],
    customizable: false,
    image:
      'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=85&w=900',
    fallbackImage: ambianceImage,
    desc: 'Crisp almond sablé shell layered with roasted pistachio praline cream, subtle rosewater, and crushed green pistachios.',
  },
  {
    id: 'espresso-tiramisu-dome',
    category: 'desserts',
    dietary: 'house-pastry',
    featured: false,
    name: 'Espresso Tiramisu Dome',
    price: '$8.25',
    priceValue: 8.25,
    tag: 'House Made',
    origin: 'House Espresso Soak',
    method: 'Chilled 12 Hours',
    tastingNotes: ['Mascarpone', 'Single-Origin Espresso', 'Dutch Cocoa'],
    customizable: false,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=85&w=900',
    fallbackImage: heroCupImage,
    desc: 'Espresso-soaked savoiardi core folded inside whipped mascarpone mousse and finished in fine cocoa.',
  },
  {
    id: 'smoked-vanilla-mille-feuille',
    category: 'desserts',
    dietary: 'house-pastry',
    featured: false,
    name: 'Smoked Vanilla Mille-Feuille',
    price: '$8.50',
    priceValue: 8.5,
    tag: 'Artisanal',
    origin: 'Tahitian Vanilla Pod',
    method: 'Inverted Puff Pastry',
    tastingNotes: ['Caramelized Butter', 'Warm Smoke', 'Vanilla Bean'],
    customizable: false,
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=85&w=900',
    fallbackImage: backgroundCupImage,
    desc: 'Three caramelized pastry sheets piped with light oak-smoked vanilla diplomat cream just before service.',
  },
  {
    id: 'salted-caramel-eclair',
    category: 'desserts',
    dietary: 'gluten-free',
    featured: false,
    name: 'Salted Caramel Pecan Eclair',
    price: '$6.75',
    priceValue: 6.75,
    tag: 'Gluten-Free',
    origin: 'Toasted Texas Pecans',
    method: 'Rice-Flour Choux',
    tastingNotes: ['Burnt Caramel', 'Sea Salt Flake', 'Roasted Pecan'],
    customizable: false,
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=85&w=900',
    fallbackImage: glowingCupImage,
    desc: 'Crisp choux filled with salted brown-butter caramel cream, dipped in dark chocolate glaze and roasted pecans.',
  },
];

export const WORKSPACE_FEATURES = [
  {
    id: 'fiber',
    iconName: 'WifiHigh',
    metric: '1.2 Gbps',
    title: 'Symmetrical Fiber Network',
    desc: 'Dedicated dual-band fiber across every lounge table and quiet booth, engineered for lag-free design reviews and builds.',
  },
  {
    id: 'power',
    iconName: 'Plug',
    metric: '100% Seats',
    title: 'Integrated Desk Power',
    desc: 'Recessed AC and 65W USB-C power docks built flush into every walnut work table, eliminating adapter clutter.',
  },
  {
    id: 'acoustics',
    iconName: 'SpeakerSlash',
    metric: '42 dB Max',
    title: 'Acoustic Calm Zones',
    desc: 'Cedar slat acoustic baffles separate the espresso bar from our quiet study room so deep concentration stays protected.',
  },
  {
    id: 'seating',
    iconName: 'Armchair',
    metric: '8-Hour Fit',
    title: 'Craft Ergonomic Seating',
    desc: 'Contoured solid-walnut chairs, supportive reading armchairs, and counter-height bar stools matched to natural posture.',
  },
];

export const WORKSPACE_PASSES = [
  {
    id: 'day-pass',
    name: 'Day Sanctuary Pass',
    price: '$18',
    detail: 'Reserved power seat + two specialty filter or espresso brews.',
  },
  {
    id: 'weekly-pass',
    name: 'Weekly Nomad Pass',
    price: '$74',
    detail: 'Seven-day quiet zone access, priority booth hours, bottomless drip.',
  },
  {
    id: 'focus-booth',
    name: 'Acoustic Focus Booth',
    price: '$26',
    detail: 'Sound-dampened two-hour private booth for client calls and sprints.',
  },
];

export const ROAST_MARQUEE_ITEMS = [
  'Ethiopian Yirgacheffe',
  'Colombian Huila Micro-Lot',
  'Small-Batch Roasted Weekly',
  '42 dB Acoustic Calm',
  'Stoneware Poured',
  'Gigabit Fiber Sanctuary',
  'Baked Fresh at 6:00 AM',
];

export const REVIEWS = [
  {
    id: 'camille',
    name: 'Camille Laurent',
    role: 'Principal Product Designer',
    company: 'Atelier Nord',
    quote:
      'Consistent gigabit Wi-Fi and warm daylight are hard enough to find together. Pairing them with a balanced cortado makes Lumé my weekday studio.',
    stars: 5,
    favoriteOrder: 'Lumé Cortado',
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    role: 'Acoustic Architect',
    company: 'Koto Spatial',
    quote:
      'Most cafés echo like train stations. Here the timber baffles keep conversation soft while the Yirgacheffe cold drip stays bright over two hours.',
    stars: 5,
    favoriteOrder: 'Yirgacheffe Cold Drip',
  },
  {
    id: 'nadia',
    name: 'Nadia Benali',
    role: 'Pastry Director & Food Writer',
    company: 'Table & Grain',
    quote:
      'The Gold Velvet Latte never masks the espresso underneath, and the pistachio rose tart has genuine snap in the sablé crust.',
    stars: 5,
    favoriteOrder: 'Pistachio Rose Tart',
  },
  {
    id: 'tomas',
    name: 'Tomás Herrera',
    role: 'Staff Systems Engineer',
    company: 'Verve Labs',
    quote:
      'USB-C power built right into the walnut tables and zero glare on my laptop screen. I finish my deepest writing sessions here before noon.',
    stars: 5,
    favoriteOrder: 'Espresso Con Panna',
  },
];

export const CAFE_INFO = {
  addressLine1: '42 Golden Ray Boulevard',
  addressLine2: 'Nomad District, CA 90210',
  fullAddress: '42 Golden Ray Boulevard, Nomad District, CA 90210',
  weekdayHours: 'Mon - Fri: 7:00 AM - 8:00 PM',
  weekendHours: 'Sat - Sun: 8:00 AM - 9:00 PM',
  email: 'hello@lumecafe.com',
  phone: '+1 (415) 839-2041',
};
