// All copy and structured data for Rajmahal — A Unit of Thakurji Baraat Ghar
// Sourced from the property listing for Suratgarh, Sri Ganganagar, Rajasthan.
// Replace placeholder figures (phone/email) with the property's real contact details.

export const hotel = {
  name: 'Rajmahal',
  unitOf: 'A Unit of Thakurji Baraat Ghar',
  tagline: 'A Palace Address on the Thar',
  city: 'Suratgarh',
  region: 'Sri Ganganagar, Rajasthan',
  address:
    'Khasra No. 227/8, Suratgarh to Badopal Road, near JR School, Suratgarh, Sri Ganganagar, Rajasthan – 335804',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Rajmahal+Suratgarh+to+Badopal+Road+Suratgarh+Sri+Ganganagar+Rajasthan+335804&output=embed',
  phone: '+91 98XXX XXXXX',
  email: 'reservations@rajmahalsuratgarh.com',
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
  earlyCheckIn:
    'Early check-in from 9:00 AM can be arranged for an additional charge — ask at the time of booking.',
}

export const transit = [
  {
    name: 'Suratgarh Junction Railway Station',
    mode: 'Railway',
    distance: '3 km',
  },
]

// Headline amenities shown across the site
export const highlightAmenities = [
  {
    key: 'pool',
    name: 'Infinity Swimming Pool',
    description:
      'A long, mirror-still infinity pool that holds the colour of the desert sky from sunrise to last light.',
  },
  {
    key: 'gym',
    name: 'Gym',
    description:
      'A quiet, well-equipped fitness room — open early for guests who keep their own hours.',
  },
  {
    key: 'service',
    name: 'Room Service',
    description:
      'Meals and refreshments brought to your suite, any hour, without ever leaving the courtyard view.',
  },
]

// Full amenities list compiled from the property's facilities
export const allAmenities = [
  {
    key: 'pool',
    title: 'Infinity Swimming Pool',
    copy: 'The signature of Rajmahal — a long reflecting pool framed by sandstone jaali screens, open to guests through the day and lit gold after dark.',
  },
  {
    key: 'gym',
    title: 'Fitness Room',
    copy: 'A compact, fully-equipped gym for an early start before the desert heat sets in.',
  },
  {
    key: 'service',
    title: '24-Hour Room Service',
    copy: 'In-room dining served at any hour — breakfast on the balcony, dinner under the courtyard stars.',
  },
  {
    key: 'wifi',
    title: 'Wi-Fi Throughout',
    copy: 'Complimentary, reliable wireless across rooms, suites and common areas.',
  },
  {
    key: 'ac',
    title: 'Air Conditioning',
    copy: 'Every room and suite is climate-controlled against the Thar\u2019s extremes.',
  },
  {
    key: 'safe',
    title: 'In-Room Electronic Safe',
    copy: 'Secure storage for valuables and travel documents, available in select rooms and suites.',
  },
  {
    key: 'bathtub',
    title: 'Soaking Tubs',
    copy: 'Deep bathtubs in the Deluxe Room, Suite and Rajmahal Suite — a slow end to a long day on the road.',
  },
  {
    key: 'water',
    title: 'Mineral Water Service',
    copy: 'Bottled mineral water available in-room on request (additional charge applies).',
  },
  {
    key: 'toiletries',
    title: 'Hot Water &amp; Toiletries',
    copy: 'Round-the-clock hot water and a curated set of bath toiletries in every bathroom.',
  },
  {
    key: 'checkin',
    title: 'Flexible Early Check-In',
    copy: 'Arriving before noon? Early check-in from 9 AM can be arranged for an additional charge.',
  },
  {
    key: 'garden',
    title: 'Courtyard Garden',
    copy: 'A landscaped courtyard between the suites and the pool deck — the heart of Rajmahal in the evening.',
  },
  {
    key: 'parking',
    title: 'On-Site Parking',
    copy: 'Open parking within the property grounds for self-driven guests.',
  },
]

// Room inventory — figures are nightly rates inclusive of the listed taxes & fees,
// shown with the base rate broken out for transparency.
export const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    view: 'Garden View',
    size: '162 sq.ft (15 sq.mt)',
    guests: 'Up to 3 Adults',
    beds: '1 Double Bed',
    baths: '1 Bathroom',
    description:
      'A garden-facing room with warm sandstone tones and a private soaking tub — the most accessible way into Rajmahal.',
    image: '/images/room-deluxe.jpg',
    amenities: ['Air Conditioning', 'Wi-Fi', 'Bathtub', 'TV', 'Mineral Water (on request)'],
    rate: 2863,
    taxes: 336,
    total: 3360,
    emiOff: 648,
    plan: 'Room Only · Non-Refundable',
    badge: 'Early Check-In Available',
  },
  {
    id: 'super-deluxe',
    name: 'Super Deluxe Room',
    view: 'City View',
    size: '150 sq.ft (14 sq.mt)',
    guests: 'Up to 2 Adults',
    beds: '1 Double Bed',
    baths: '1 Bathroom',
    description:
      'A brighter city-facing room with an electronic in-room safe — with the option to upgrade to a private balcony.',
    image: '/images/room-superdeluxe.jpg',
    amenities: ['Air Conditioning', 'Wi-Fi', 'Electronic Safe', 'TV', 'Mineral Water (on request)'],
    rate: 3153,
    taxes: 186,
    total: 3720,
    emiOff: 734,
    plan: 'Room Only · Non-Refundable',
    badge: 'Balcony Upgrade Available (+₹290)',
  },
  {
    id: 'suite',
    name: 'Suite Room',
    view: 'City View',
    size: '400 sq.ft (37 sq.mt)',
    guests: 'Up to 3 Adults',
    beds: 'Bedroom + Adjoining Lounge',
    baths: '1 Bathroom',
    description:
      'A generous multi-room suite with a separate lounge area, king bedding, and a deep soaking tub — ideal for an extended stay.',
    image: '/images/room-suite.jpg',
    amenities: ['Air Conditioning', 'Wi-Fi', 'Bathtub', 'TV', 'Mineral Water (on request)'],
    rate: 3644,
    taxes: 215,
    total: 4300,
    emiOff: 849,
    plan: 'Room Only · Non-Refundable',
    badge: 'Early Check-In Available',
  },
  {
    id: 'rajmahal-suite',
    name: 'Rajmahal Suite',
    view: 'Bay View',
    size: '800 sq.ft (74 sq.mt)',
    guests: 'Up to 6 Adults',
    beds: 'Multiple King Bedrooms + Lounges',
    baths: '5 Bathrooms',
    description:
      'The flagship of the property — five king-bedded rooms and three lounge areas across 800 sq.ft, with five bathrooms and round-the-clock hot water. Built for families and groups travelling together.',
    image: '/images/room-rajmahal.jpg',
    amenities: ['Air Conditioning', 'TV', 'Hot & Cold Water', 'Toiletries', 'Mineral Water (on request)'],
    rate: 3814,
    taxes: 225,
    total: 4500,
    emiOff: 889,
    plan: 'Room Only · Non-Refundable',
    badge: 'Early Check-In Available',
    flagship: true,
  },
]

// Gallery categories — placeholders for the 114 property photographs.
// Swap each `image` field for a real photo URL once available.
export const galleryCategories = [
  { key: 'facade', label: 'The Facade', count: 18, tall: true },
  { key: 'pool', label: 'Infinity Pool', count: 14 },
  { key: 'deluxe', label: 'Deluxe Room', count: 12 },
  { key: 'superdeluxe', label: 'Super Deluxe Room', count: 11, tall: true },
  { key: 'suite', label: 'Suite Room', count: 13 },
  { key: 'rajmahalsuite', label: 'Rajmahal Suite', count: 16 },
  { key: 'courtyard', label: 'Courtyard & Garden', count: 12 },
  { key: 'gym', label: 'Fitness Room', count: 6 },
  { key: 'dining', label: 'Dining & Room Service', count: 12, tall: true },
]

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms & Suites' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Location & Contact' },
]
