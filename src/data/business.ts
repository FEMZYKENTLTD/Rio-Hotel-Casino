/**
 * Verified business facts for Rio Hotel & Casino (Las Vegas).
 *
 * Sole factual sources for this project:
 *  1. The Google Maps listing resolved from the supplied short link
 *     https://maps.app.goo.gl/z8W3F3FCK7LAB7iw7
 *  2. The listing's associated website, https://www.riolasvegas.com/
 *
 * Nothing in this file is invented. Numbers, policies and names were taken
 * directly from those two sources during research on 2026-12-13.
 */

export const business = {
  name: 'Rio Hotel & Casino',
  shortName: 'Rio',
  fullName: 'Rio Hotel & Casino, Las Vegas',
  tagline: 'An icon reborn — just right off the Strip, right on value.',
  category: '4-star hotel · casino resort',
  industry: 'Hospitality — hotel, casino, dining and entertainment',

  address: {
    street: '3700 W Flamingo Rd',
    city: 'Las Vegas',
    region: 'NV',
    postalCode: '89103',
    country: 'US',
    formatted: '3700 W Flamingo Rd, Las Vegas, NV 89103',
    plusCode: '4R97+F8 Las Vegas, Nevada',
  },

  geo: { lat: 36.1187296, lng: -115.1866684 },

  phones: [
    { label: 'Local', number: '(702) 777-7777', tel: '+17027777777' },
    { label: 'Toll free', number: '866.746.7671', tel: '+18667467671' },
    { label: 'Casino', number: '800.752.9746 (800-PLAYRIO)', tel: '+18007529746' },
  ],

  links: {
    listing: 'https://maps.app.goo.gl/z8W3F3FCK7LAB7iw7',
    website: 'https://www.riolasvegas.com/',
    directions: 'https://maps.app.goo.gl/z8W3F3FCK7LAB7iw7',
    book: 'https://reservations.riolasvegas.com/',
    offers: 'https://www.riolasvegas.com/offers',
    contact: 'https://www.riolasvegas.com/contact-us',
    faq: 'https://www.riolasvegas.com/frequently-asked-questions',
    chat: 'https://rita.riolasvegas.com/',
    parking: 'https://www.riolasvegas.com/free-parking-rideshare/',
    responsibleGaming: 'https://www.riolasvegas.com/casino/responsible-gaming',
    rioRewards: 'https://www.riolasvegas.com/rio-rewards',
    events: 'https://www.riolasvegas.com/rio-events',
    boxOfficeMail: 'mailto:rioboxoffice@riolasvegas.com',
    gallery: 'https://www.riolasvegas.com/about-the-rio/rio-las-vegas-photo-gallery',
  },

  /** Facts shown on the Google Maps listing. */
  listing: {
    rating: 3.8,
    reviewCount: 48166,
    starClass: '4-star hotel',
    photoCount: '86,688 photos',
    lgbtqFriendly: true,
    checkIn: '4:00 PM',
    checkOut: '11:00 AM',
    reviewSources: [
      { name: 'Google', score: '3.8 / 5', reviews: '48,166' },
      { name: 'Tripadvisor', score: '3.5 / 5', reviews: '27,441' },
      { name: 'Trip.com', score: '3.9 / 5', reviews: '695' },
      { name: 'Priceline', score: '6.9 / 10', reviews: '671' },
    ],
    directory: [
      { label: 'Food & Drink', count: 19 },
      { label: 'Shopping', count: 10 },
      { label: 'Recreations', count: 2 },
      { label: 'Services', count: 2 },
      { label: 'Health & Beauty', count: 1 },
      { label: 'Lodging', count: 2 },
      { label: 'Parking', count: 2 },
      { label: 'Other', count: 26 },
    ],
    directoryHighlights: [
      {
        name: 'Penn & Teller Theater',
        type: 'Performing arts theater · Floor 1',
        rating: 4.6,
        reviews: 5028,
      },
      {
        name: 'KISS World featuring KISS Mini Golf and KISS World Museum',
        type: 'Miniature golf course · Floor 1',
        rating: 4.6,
        reviews: 1805,
        hours: 'Opens 12 PM',
      },
      {
        name: 'WOW - The Vegas Spectacular',
        type: 'Circus · Floor 1',
        rating: 4.5,
        reviews: 1931,
        hours: 'Opens 5 PM',
      },
      {
        name: 'Smashburger',
        type: 'Hamburger restaurant',
        rating: 4.0,
        reviews: 1946,
        hours: 'Opens 10 AM',
      },
    ],
    /** Exact description from the listing's hotel details. */
    description:
      'This vibrant casino resort is a mile from The Strip, 4 miles from Harry Reid International Airport and 12 miles from the Red Rock Canyon National Conservation Area.',
    amenities: [
      'Free Wi-Fi',
      'Free parking',
      'Outdoor pool',
      'Fitness center',
      'Restaurant',
      'Bar',
      'Air-conditioned',
      'Accessible',
      'Pet-friendly',
      'Room service',
      'Laundry service',
      'Business center',
      'Airport shuttle',
      'Hot tub',
      'Kid-friendly',
    ] as const,
  },

  /** Distances quoted in the listing description. */
  distances: [
    { place: 'The Strip', value: '1 mile' },
    { place: 'Harry Reid International Airport', value: '4 miles' },
    { place: 'Red Rock Canyon National Conservation Area', value: '12 miles' },
  ],

  resortFee: {
    amount: '$52.00 + taxes per night ($58.96)',
    includes: [
      '50% off show tickets (excluding The Empire Strips Back)',
      '2-for-1 mimosas at The Kitchen Table',
      'Self and valet parking',
      'Property and in-room Wi-Fi',
      'Fitness center access',
      'Seasonal pool access',
      'Local and toll-free calls',
    ],
    source: 'riolasvegas.com hotel FAQ',
  },

  policies: {
    pets: 'Dogs weighing 50 lbs or less are allowed, up to 2 dogs maximum. Pet fee: $150 per night, per dog. Registration form required at check-in.',
    housekeeping:
      'Guests can opt out of housekeeping during their stay by placing the “Do Not Disturb” sign on the door.',
    roomService: '7:00 AM – 12:45 PM (order online ahead of time)',
    cashless: 'Rio does not accept cash at check-in or check-out for payments or incidentals.',
    cancellation:
      'Free cancellations are available for refundable rates if completed at least 72 hours before the check-in date.',
    smoking: 'Smoking and vaping are allowed in most areas of the casino.',
    tableGames: 'Table games are available 24 hours a day, seven days a week.',
  },

  /** Photo / research provenance for the handover report. */
  provenance: {
    researchedOn: '2026-12-13',
    listingUrl: 'https://maps.app.goo.gl/z8W3F3FCK7LAB7iw7',
    websiteUrl: 'https://www.riolasvegas.com/',
  },
} as const;

export type Business = typeof business;
