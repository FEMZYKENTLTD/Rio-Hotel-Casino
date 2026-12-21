/**
 * Site content — every entry traces to the Google Maps listing or
 * https://www.riolasvegas.com/ (research date 2026-12-13).
 * Descriptions are quoted or paraphrased strictly from those sources;
 * where no description exists, none is invented.
 */

import { asset } from '../lib/asset';

export type RoomCategory = 'remodeled' | 'premier' | 'signature' | 'villas';

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  image: string;
  /** Only populated where the official site provides a description. */
  description?: string;
  features?: string[];
  detailUrl: string;
}

export const roomCategories: { id: RoomCategory; label: string; blurb: string }[] = [
  {
    id: 'remodeled',
    label: 'Remodeled Suites',
    blurb:
      'Newly remodeled 582 sq. ft. suites in the Ipanema Tower — new beds, new carpet, new everything.',
  },
  {
    id: 'premier',
    label: 'Premier Suites',
    blurb: 'One-bedroom suites with distinct living and dining areas. Space to stay, space to play.',
  },
  {
    id: 'signature',
    label: 'Signature Suites',
    blurb:
      'Rooftop suites in the Masquerade Tower with private pools and city views, 4,500–5,100 sq. ft.',
  },
  {
    id: 'villas',
    label: 'Villas & Penthouses',
    blurb: 'Palazzo Villa configurations and penthouse living for extended stays and big groups.',
  },
];

export const rooms: Room[] = [
  {
    id: 'remodeled-king',
    name: 'Remodeled King Suite',
    category: 'remodeled',
    image: asset('images/suite-king.jpg'),
    description:
      'A reimagined 582+ sq. ft. suite with one king bed and all-new furnishings and fittings. Walk-in shower, 65-inch TV, sectional sofa with queen-sized pull-out bed, floor-to-ceiling windows and a mini-refrigerator.',
    features: ['582+ sq. ft.', '1 king bed', 'Walk-in shower', '65" TV', 'Queen pull-out sofa', 'Mini-fridge'],
    detailUrl: 'https://www.riolasvegas.com/rooms/1-king-bed',
  },
  {
    id: 'remodeled-2-queens',
    name: 'Remodeled 2 Queens Suite',
    category: 'remodeled',
    image: asset('images/suite-detail.jpg'),
    description:
      'A newly renovated 582+ sq. ft. suite with two queen beds and all-new furnishings and fittings, with the same walk-in shower, 65-inch TV, sectional sofa with pull-out and floor-to-ceiling windows.',
    features: ['582+ sq. ft.', '2 queen beds', 'Walk-in shower', '65" TV', 'Queen pull-out sofa', 'Mini-fridge'],
    detailUrl: 'https://www.riolasvegas.com/rooms/2-queen-beds',
  },
  {
    id: 'remodeled-strip-view',
    name: 'Remodeled King Suite — Strip View',
    category: 'remodeled',
    image: asset('images/suite-strip-view.jpg'),
    description:
      'Sweeping views of the Las Vegas Strip from a refreshed 582+ sq. ft. suite with a king bed, all-new furnishings, walk-in shower, 65-inch TV, sectional sofa with pull-out and floor-to-ceiling windows.',
    features: ['Strip view', '582+ sq. ft.', '1 king bed', 'High-floor options', 'Walk-in shower', '65" TV'],
    detailUrl: 'https://www.riolasvegas.com/rooms/1-bedroom-suite-1-king-bed-renovated',
  },
  {
    id: 'premier-1br',
    name: 'Premier One-Bedroom Suite',
    category: 'premier',
    image: asset('images/suite-wide.jpg'),
    description:
      'One-bedroom suites over 1,100 sq. ft. with a king bed, one-and-a-half bathrooms and a separate living and dining area. Mini-refrigerator, flat-screen TVs with On Demand movies, large spa tub, walk-in shower, robes and double vanity.',
    features: ['1,100+ sq. ft.', '1 king bed', '1.5 bathrooms', 'Separate living & dining', 'Spa tub', 'Double vanity'],
    detailUrl: 'https://www.riolasvegas.com/rooms/premier-one-bedroom-suite-1-king-bed',
  },
  {
    id: 'premier-strip',
    name: 'Premier Suite — Strip View',
    category: 'premier',
    image: asset('images/suite-strip-view.jpg'),
    description:
      'The one-bedroom premier layout with magnificent views of the Las Vegas Strip — over 1,100 sq. ft. with a king bed, one-and-a-half bathrooms and separate living and dining areas.',
    features: ['Strip view', '1,100+ sq. ft.', '1 king bed', '1.5 bathrooms', 'Spa tub', 'Living & dining'],
    detailUrl: 'https://www.riolasvegas.com/rooms/premier-one-bedroom-suite-1-king-bed-strip-view',
  },
  {
    id: 'chairman',
    name: 'Chairman Suite',
    category: 'signature',
    image: asset('images/suite-wide.jpg'),
    description:
      'A rooftop suite in the Masquerade Tower, 4,500–5,100 sq. ft., with a private pool and mountain views, a one-bedroom king suite, one-and-a-half bathrooms, round dining table, bar, pool table, arcade games, billiards and a jacuzzi tub.',
    features: ['4,500–5,100 sq. ft.', 'Private pool', 'Pool table & arcade', 'Bar', 'Jacuzzi tub', 'Mountain views'],
    detailUrl: 'https://www.riolasvegas.com/rooms/chairman-suite',
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    category: 'signature',
    image: asset('images/suite-detail.jpg'),
    description:
      'Rooftop Masquerade Tower suite of 4,500–5,100 sq. ft. with a private pool and mountain views, king bedroom, one-and-a-half bathrooms, a 12–16 seat dining room, bar, multimedia living room, fireplace, upgraded bath amenities and jacuzzi tub.',
    features: ['4,500–5,100 sq. ft.', 'Private pool', 'Seats 12–16', 'Fireplace', 'Bar', 'Jacuzzi tub'],
    detailUrl: 'https://www.riolasvegas.com/rooms/presidential-suite',
  },
  {
    id: 'palazzo-villas',
    name: 'Palazzo Villas',
    category: 'villas',
    image: asset('images/suite-king.jpg'),
    description:
      'One-, two-, three- and six-bedroom Palazzo Villa configurations are offered for groups and extended stays.',
    features: ['1–6 bedrooms', 'Villa-style living', 'Group-friendly'],
    detailUrl: 'https://www.riolasvegas.com/rooms/one-bedroom-palazzo-villa',
  },
  {
    id: 'penthouses',
    name: 'Penthouses',
    category: 'villas',
    image: asset('images/suite-wide.jpg'),
    description: 'Penthouse-level accommodations at Rio Hotel & Casino.',
    features: ['Top-floor living', 'Premium views'],
    detailUrl: 'https://www.riolasvegas.com/rooms/penthouses',
  },
];

/* ------------------------------------------------------------------ casino */

export interface CasinoGame {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const casinoGames: CasinoGame[] = [
  {
    id: 'table-games',
    name: 'Table Games',
    description:
      'Try your hand at a favorite table game, from baccarat to blackjack, roulette to craps — open 24 hours a day, seven days a week.',
    image: asset('images/casino-baccarat.jpg'),
  },
  {
    id: 'slots',
    name: 'Slots',
    description: 'Take a spin with over 800 new slot machines, from the classic reels to the newest titles.',
    image: asset('images/casino-high-limit.jpg'),
  },
  {
    id: 'sportsbook',
    name: 'William Hill Sportsbook',
    description: 'Nevada’s largest sports wagering menu, plus the Race & Sportsbook Bar on the floor.',
    image: asset('images/casino-craps.jpg'),
  },
  {
    id: 'baccarat-room',
    name: 'Baccarat Room',
    description: 'Rio’s new Baccarat Room is open to everyone — no invitation required.',
    image: asset('images/casino-dragon-lair.jpg'),
  },
];

export const rioRewardsFacts = [
  'Earn rewards up to 8X faster than other Las Vegas casinos (per riolasvegas.com).',
  'A point is worth a penny — earned at slots, table games and around the resort.',
  'Sign up free at the Rewards Desk or pre-register online.',
  'Check balances at Rio Rewards kiosks throughout the casino or at Player Services.',
];

/* ------------------------------------------------------------------ dining */

export type DiningKind = 'restaurant' | 'food-hall' | 'bar' | 'quick';

export interface Venue {
  id: string;
  name: string;
  kind: DiningKind;
  description?: string;
  image?: string;
  tag?: string;
  detailUrl: string;
}

export const diningKinds: { id: DiningKind; label: string }[] = [
  { id: 'restaurant', label: 'Restaurants' },
  { id: 'food-hall', label: 'Food Hall' },
  { id: 'bar', label: 'Bars & Lounges' },
  { id: 'quick', label: 'Quick Bites' },
];

export const venues: Venue[] = [
  {
    id: 'high-stakes',
    name: 'High Stakes Vegas',
    kind: 'restaurant',
    tag: 'Steakhouse · Masquerade Tower',
    description:
      'In partnership with acclaimed local chef James Trees, High Stakes revives the classic American steakhouse with 180-degree views of the Strip and valley, unique beef ranch selections, game meats, dramatic seafood towers and show-stopping desserts.',
    image: asset('images/dining-highstakes-table.jpg'),
    detailUrl: 'https://www.riolasvegas.com/restaurants/highstakes',
  },
  {
    id: 'kitchen-table',
    name: 'The Kitchen Table',
    kind: 'restaurant',
    tag: 'Breakfast & lunch',
    description:
      'Breakfast and lunch classics with a modern spin and a spirited beverage program — home of the 2-for-1 mimosas included with the resort fee.',
    image: asset('images/dining-kitchen-table.jpg'),
    detailUrl: 'https://www.riolasvegas.com/restaurants/thekitchentable',
  },
  {
    id: 'tacos-del-rio',
    name: 'Tacos Del Rio Cocina & Bar',
    kind: 'restaurant',
    tag: 'Mexican · Bar',
    description: 'One of Rio’s featured dining destinations named by the resort’s own About page.',
    detailUrl: 'https://www.riolasvegas.com/restaurants/tacos-del-rio-cocina-and-bar',
  },
  {
    id: 'luckleys',
    name: 'Revolution Bar & Grill',
    kind: 'restaurant',
    tag: 'American grill & bar',
    detailUrl: 'https://www.riolasvegas.com/restaurants/revolution-bar-grill',
  },
  {
    id: 'eggslut',
    name: 'Eggslut',
    kind: 'restaurant',
    tag: 'Breakfast · Burgers',
    detailUrl: 'https://www.riolasvegas.com/restaurants/eggslut',
  },
  {
    id: 'kang-kitchen',
    name: 'Kang’s Kitchen',
    kind: 'restaurant',
    tag: 'Asian',
    detailUrl: 'https://www.riolasvegas.com/restaurants/kangs-kitchen',
  },
  {
    id: 'kj-dim-sum',
    name: 'KJ Dim Sum',
    kind: 'restaurant',
    tag: 'Chinese · Dim sum',
    detailUrl: 'https://www.riolasvegas.com/restaurants/kj-dim-sum',
  },
  {
    id: 'smashburger',
    name: 'Smashburger',
    kind: 'restaurant',
    tag: 'Hamburger restaurant · Opens 10 AM · 4.0★ (1,946 Google reviews)',
    detailUrl: 'https://www.riolasvegas.com/restaurants/smashburger',
  },
  {
    id: 'canteen',
    name: 'Canteen Food Hall',
    kind: 'food-hall',
    tag: 'Stack’d Burger · Tokyo Bites · Tender Crush · Tony Luke’s · Shogun Ramen',
    description:
      'The most recent addition to Rio’s food and beverage line-up — a food hall hosting five concepts under one roof.',
    image: asset('images/dining-food.jpg'),
    detailUrl: 'https://www.riolasvegas.com/canteen-food-hall',
  },
  {
    id: 'stackd',
    name: 'Stack’d Burger',
    kind: 'food-hall',
    tag: 'Canteen Food Hall',
    detailUrl: 'https://www.riolasvegas.com/restaurants/stackd-burgers',
  },
  {
    id: 'tokyo-bites',
    name: 'Tokyo Bites',
    kind: 'food-hall',
    tag: 'Canteen Food Hall',
    detailUrl: 'https://www.riolasvegas.com/restaurants/tokyo-bites',
  },
  {
    id: 'tender-crush',
    name: 'Tender Crush',
    kind: 'food-hall',
    tag: 'Canteen Food Hall',
    detailUrl: 'https://www.riolasvegas.com/restaurants/tender-crush',
  },
  {
    id: 'tony-lukes',
    name: 'Tony Luke’s',
    kind: 'food-hall',
    tag: 'Canteen Food Hall · Cheesesteaks',
    detailUrl: 'https://www.riolasvegas.com/restaurants/tony-lukes',
  },
  {
    id: 'shogun-ramen',
    name: 'Shogun Ramen',
    kind: 'food-hall',
    tag: 'Canteen Food Hall · Ramen',
    detailUrl: 'https://www.riolasvegas.com/restaurants/shogun-ramen',
  },
  {
    id: 'voodoo-lounge',
    name: 'VooDoo Lounge',
    kind: 'bar',
    tag: 'Rooftop lounge',
    description:
      'Per the resort’s own FAQ, the view from VooDoo Lounge is described by non-hotel guests as breathtaking and unforgettable.',
    detailUrl: 'https://www.riolasvegas.com/bars-lounges/voodoo-lounge',
  },
  {
    id: 'lapa-lounge',
    name: 'Lapa Lounge',
    kind: 'bar',
    tag: 'Newest addition',
    description: 'Named by the resort as the most recent addition to its food and beverage line-up.',
    detailUrl: 'https://www.riolasvegas.com/bars-lounges/lapa-lounge',
  },
  {
    id: 'wine-cellar',
    name: 'The Wine Cellar Tasting Room',
    kind: 'bar',
    tag: 'Wine · Tasting',
    description: 'Rediscover The Wine Cellar Tasting Room, where every bottle tells a story of craftsmanship and terroir.',
    detailUrl: 'https://www.riolasvegas.com/bars-lounges/the-wine-cellar-tasting-room',
  },
  {
    id: 'shutters',
    name: 'Shutters Bar',
    kind: 'bar',
    tag: 'Casino floor',
    detailUrl: 'https://www.riolasvegas.com/bars-lounges/shutters-bar',
  },
  {
    id: 'masquerade-bar',
    name: 'Masquerade Bar',
    kind: 'bar',
    tag: 'Casino floor',
    detailUrl: 'https://www.riolasvegas.com/bars-lounges/masquerade-bar',
  },
  {
    id: 'race-sportsbook-bar',
    name: 'Race & Sportsbook Bar',
    kind: 'bar',
    tag: 'William Hill Sportsbook',
    detailUrl: 'https://www.riolasvegas.com/bars-lounges/race-sportsbook-bar',
  },
  {
    id: 'starbucks',
    name: 'Starbucks',
    kind: 'quick',
    tag: 'Coffee',
    detailUrl: 'https://www.riolasvegas.com/restaurants/starbucks',
  },
  {
    id: 'wetzels',
    name: 'Wetzel’s Pretzels',
    kind: 'quick',
    tag: 'Pretzels',
    detailUrl: 'https://www.riolasvegas.com/restaurants/wetzels-preztels',
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    kind: 'quick',
    tag: 'Desserts',
    detailUrl: 'https://www.riolasvegas.com/restaurants/ice-cream',
  },
];

/* ------------------------------------------------------------ entertainment */

export type ShowTicketState = 'official' | 'listing';

export interface Show {
  id: string;
  name: string;
  description?: string;
  image?: string;
  tag?: string;
  rating?: { value: number; reviews: number };
  detailUrl: string;
}

export const shows: Show[] = [
  {
    id: 'penn-teller',
    name: 'Penn & Teller',
    tag: 'Penn & Teller Theater · Floor 1',
    description:
      'Edgy. Provocative. Hilarious. The “Bad Boys of Magic” offer decades of Vegas showmanship with new creative twists.',
    image: asset('images/show-penn-teller.jpg'),
    rating: { value: 4.6, reviews: 5028 },
    detailUrl: 'https://www.riolasvegas.com/shows/penn-teller',
  },
  {
    id: 'wow',
    name: 'WOW – The Vegas Spectacular',
    tag: 'Circus · Floor 1 · Opens 5 PM',
    description:
      'An awe-inspiring delight and Best of Las Vegas award winner — 30+ performers fly, flip, dance, and defy the imagination.',
    image: asset('images/show-wow.jpg'),
    rating: { value: 4.5, reviews: 1931 },
    detailUrl: 'https://www.riolasvegas.com/shows/wow-the-vegas-spectacular',
  },
  {
    id: 'comedy-cellar',
    name: 'Comedy Cellar',
    tag: 'Stand-up comedy',
    description:
      'Find your next favorite standup star at the West Coast outpost of the original New York landmark Comedy Cellar.',
    detailUrl: 'https://www.riolasvegas.com/shows/comedy-cellar',
  },
  {
    id: 'empire-strips-back',
    name: 'The Empire Strips Back',
    tag: 'Burlesque parody',
    description: 'The burlesque parody that blends seduction and sci-fi. Now showing at Rio Las Vegas.',
    detailUrl: 'https://www.riolasvegas.com/shows/the-empire-strips-back',
  },
  {
    id: 'tony-tina',
    name: 'Tony n’ Tina’s Wedding',
    tag: 'Interactive theatre',
    detailUrl: 'https://www.riolasvegas.com/shows/tony-n-tinas-wedding',
  },
  {
    id: 'faaabulous',
    name: 'Faaabulous Drag Brunch Show',
    tag: 'Brunch show',
    detailUrl: 'https://www.riolasvegas.com/shows/faaabulous-drag-brunch-show',
  },
  {
    id: 'aussie-heat',
    name: 'Aussie Heat',
    tag: 'Dance revue',
    detailUrl: 'https://www.riolasvegas.com/shows/aussie-heat',
  },
  {
    id: 'punk-rock-brunch',
    name: 'Punk Rock Brunch',
    tag: 'Brunch · Live music',
    detailUrl: 'https://www.riolasvegas.com/shows/punk-rock-brunch',
  },
  {
    id: 'golden-girls-brunch',
    name: 'Golden Girls Brunch',
    tag: 'Brunch show',
    detailUrl: 'https://www.riolasvegas.com/shows/golden-girls-brunch',
  },
  {
    id: 'haunted-brunch',
    name: 'Haunted Brunch',
    tag: 'Brunch show',
    detailUrl: 'https://www.riolasvegas.com/shows/haunted-brunch',
  },
];

export const boxOffice = {
  wow: 'The WOW box office is open daily, 4:00 PM – 10:00 PM (subject to change), located in the Masquerade casino in front of the WOW showroom.',
  penn: 'The Penn & Teller box office is open 7:00 PM – 8:30 PM on Penn & Teller performance nights, located in front of the Penn & Teller theater.',
  asl: 'ASL interpreter services are available for Penn & Teller, Comedy Cellar, The Empire Strips Back and WOW – The Vegas Spectacular with at least 48 hours’ notice: rioboxoffice@riolasvegas.com.',
  payment: 'The box office is cashless — credit cards and Apple Pay only. Tickets are non-refundable, with the option to move to a future show date.',
};

export const showPolicies = [
  'Weapons of any kind are strictly prohibited.',
  'No cameras, audio or video recording.',
  'No smoking or vaping.',
  'No outside food or drink.',
  'Digital or photo copies of a photo ID are not accepted — bring your physical ID.',
  'All guests and belongings are subject to security screening before entry.',
];

/* --------------------------------------------------------------- recreation */

export interface RecreationItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  tag?: string;
  detailUrl?: string;
}

export const recreationItems: RecreationItem[] = [
  {
    id: 'ipanema-pool',
    name: 'Ipanema Pool',
    tag: '3-acre oasis · Seasonal',
    description:
      'A newly revamped 3-acre, Brazilian-inspired pool oasis with swaying palms, lush tropical plants, colorful umbrellas and a festive atmosphere — four distinct pool areas, hot tubs, all-new spacious cabanas, plush daybeds and comfortable loungers.',
    image: asset('images/pool-hero.jpg'),
    detailUrl: 'https://www.riolasvegas.com/rio-pool',
  },
  {
    id: 'cabanas',
    name: 'Cabanas & Daybeds',
    tag: 'Private reservations',
    description:
      'Elevate your pool experience with a private cabana or daybed, with specialty cocktails, frozen favorites, beers, breakfast bites and lunch options served poolside.',
    image: asset('images/pool-cabana.jpg'),
    detailUrl: 'https://www.riolasvegas.com/rio-pool',
  },
  {
    id: 'kiss-mini-golf',
    name: 'KISS World Mini Golf & Museum',
    tag: 'Floor 1 · 4.6★ (1,805 Google reviews) · Opens 12 PM',
    description:
      'The listing’s directory records KISS World featuring KISS Mini Golf and KISS World Museum as one of the resort’s recreations.',
    detailUrl: 'https://www.riolasvegas.com/kiss-by-monster-mini-golf',
  },
  {
    id: 'fitness',
    name: 'Newly Renovated Fitness Center',
    tag: 'Included with resort fee',
    description: 'Cutting-edge cardio and strength equipment. Fitness center access is included in the nightly resort fee.',
    detailUrl: 'https://www.riolasvegas.com/hotel/fitness-center',
  },
  {
    id: 'shops',
    name: 'Shops at Rio',
    tag: 'Shopping · 10 listings',
    description: 'The listing’s directory records ten shopping destinations inside the resort.',
    detailUrl: 'https://www.riolasvegas.com/shops-at-rio',
  },
  {
    id: 'business',
    name: 'Business Center',
    tag: 'Full service',
    description: 'A full-service business center for all your printing, packaging and shipping needs.',
    detailUrl: 'https://www.riolasvegas.com/business-services',
  },
];

/* -------------------------------------------------------------------- offers */

export interface Offer {
  id: string;
  name: string;
  description: string;
  image: string;
  ctaLabel: string;
  detailUrl: string;
}

export const offers: Offer[] = [
  {
    id: 'new-year-sale',
    name: 'The New Year Sale: Save Up to 45%',
    description:
      'Ring in the New Year with unbeatable savings — 45% off newly renovated suites for your winter getaway to Rio Las Vegas.',
    image: asset('images/suite-strip-view.jpg'),
    ctaLabel: 'Unlock this rate',
    detailUrl: 'https://www.riolasvegas.com/offers/the-new-year-sale',
  },
  {
    id: 'nye-package',
    name: 'New Year’s Eve Package',
    description:
      'Ring in 2027 at Rio Las Vegas. Book a Panoramic Suite for 180° fireworks views with optional VIP sparkling wine — only 70 suites available.',
    image: asset('images/skyline-rio-led.jpg'),
    ctaLabel: 'Reserve the package',
    detailUrl: 'https://www.riolasvegas.com/offers/new-years-eve-package',
  },
  {
    id: 'skip-the-strip',
    name: 'The Vegas You Were Promised. Now 35% Off.',
    description:
      'Skip The Strip with 35% off Rio room rates, double the fun with 2-for-1 shows, off-strip drink deals and free parking.',
    image: asset('images/casino-baccarat.jpg'),
    ctaLabel: 'See the offer',
    detailUrl: 'https://www.riolasvegas.com/offers/skipthestrip',
  },
  {
    id: 'perfect-blend',
    name: 'The Perfect Blend Offer',
    description: 'Two nights of comfort, one complimentary bottle of wine — savor the perks on your next escape.',
    image: asset('images/dining-highstakes-table.jpg'),
    ctaLabel: 'Book the offer',
    detailUrl: 'https://www.riolasvegas.com/offers/the-perfect-blend-offer',
  },
  {
    id: 'breakfast-on-us',
    name: 'Breakfast On Us Package',
    description:
      'Daily breakfast included, a brand-new Ipanema Tower suite, and World of Hyatt points earned when you book direct.',
    image: asset('images/dining-kitchen-table.jpg'),
    ctaLabel: 'Book direct',
    detailUrl: 'https://www.riolasvegas.com/offers/breakfast-on-us-package',
  },
];

/* -------------------------------------------------------------------- gallery */

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export const galleryImages: GalleryImage[] = [
  { src: asset('images/hero-exterior.jpg'), alt: 'Guest in front of the glowing Rio marquee at dusk', caption: 'The Rio marquee at dusk' },
  { src: asset('images/skyline-rio-led.jpg'), alt: 'Rio tower illuminated with pink LED lights against the evening sky', caption: 'The Rio light show on the Las Vegas skyline' },
  { src: asset('images/suite-strip-view.jpg'), alt: 'King suite with corner tub and Strip-view windows', caption: 'Strip-view king suite' },
  { src: asset('images/casino-baccarat.jpg'), alt: 'Three guests laughing at a baccarat table on the casino floor', caption: 'Table games on the casino floor' },
  { src: asset('images/pool-hero.jpg'), alt: 'Guest walking past colorful umbrellas at the Ipanema Pool', caption: 'Ipanema Pool — 3-acre oasis' },
  { src: asset('images/show-wow-stage.jpg'), alt: 'Performers on stage during WOW – The Vegas Spectacular', caption: 'WOW – The Vegas Spectacular' },
  { src: asset('images/dining-highstakes-view.jpg'), alt: 'Tables set against an evening skyline view at High Stakes Vegas', caption: 'High Stakes Vegas, 50 stories up' },
  { src: asset('images/suite-king.jpg'), alt: 'Newly remodeled king suite with seating area', caption: 'Newly remodeled king suite' },
  { src: asset('images/casino-high-limit.jpg'), alt: 'High-limit slot machines on the casino floor', caption: 'High-limit slots' },
  { src: asset('images/pool-cabana.jpg'), alt: 'Interior of a poolside cabana', caption: 'Poolside cabanas' },
  { src: asset('images/show-penn-teller.jpg'), alt: 'The Penn & Teller theater during a performance', caption: 'Penn & Teller Theater' },
  { src: asset('images/dining-kitchen-table.jpg'), alt: 'Plated dishes at The Kitchen Table', caption: 'The Kitchen Table' },
  { src: asset('images/casino-craps.jpg'), alt: 'Craps and roulette action on the casino floor', caption: 'Craps & roulette' },
  { src: asset('images/suite-wide.jpg'), alt: 'Wide view of a remodeled suite living space', caption: 'Suite living space' },
  { src: asset('images/skyline-rio.jpg'), alt: 'Aerial view of the Rio towers on the Las Vegas skyline', caption: 'Rio on the skyline' },
  { src: asset('images/pool-wide.jpg'), alt: 'Wide view of the pool deck with palms and loungers', caption: 'The pool deck' },
  { src: asset('images/dining-luckleys.jpg'), alt: 'Sliders served at the resort’s tavern grill', caption: 'Tavern grill sliders' },
  { src: asset('images/show-penn-portrait.jpg'), alt: 'Stage view inside the Penn & Teller theater', caption: 'Inside the Penn & Teller Theater' },
];

/* ---------------------------------------------------------------- home stats */

export const stats = [
  { value: 1500, suffix: '+', label: 'Newly remodeled suites', sub: '582 sq. ft. and up' },
  { value: 150000, suffix: '', label: 'Sq. ft. casino floor', sub: 'Table games 24/7' },
  { value: 800, suffix: '+', label: 'New slot machines', sub: 'Classic reels to newest titles' },
  { value: 3, suffix: '-acre', label: 'Ipanema pool oasis', sub: 'Four pool areas & hot tubs' },
];
