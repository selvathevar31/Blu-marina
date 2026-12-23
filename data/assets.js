/**
 * Blu Marina — Asset Registry & Media Mapping
 *
 * Strictly uses supplied Madhav Constructions / Blu Marina assets and
 * clearly labelled dimensional placeholders for missing official renders.
 */

export const SUPPLIED_ASSETS = {
  projectLogo: {
    src: '/Marina%20Bay%20Logo.png',
    alt: 'Marina Bay by Madhav Constructions',
    status: 'supplied',
  },
  developerLogo: {
    src: '/images/logo.png',
    alt: 'Madhav Constructions',
    status: 'supplied',
  },
  projectPrimaryVisual: {
    src: '/images/blu-marina.jpg',
    alt: 'Blu Marina — Cruise-inspired waterfront lifestyle visual',
    status: 'supplied',
  },
  overviewTerraceVisual: {
    src: '/images/overview-terrace.jpg',
    alt: 'Blu Marina — Waterfront terrace overlooking the bay',
    status: 'supplied',
  },
  projectAnimationVideo: {
    src: '/media/blu-marina-animation.mp4',
    alt: 'Blu Marina — Township motion preview',
    status: 'supplied',
  },
};

export const ASSET_SLOTS = {
  heroSlides: [
    {
      id: 'hero-1',
      type: 'video',
      src: '/videos/hero1.mp4',
      alt: 'Blu Marina — Where Life Sets Sail',
      headline: 'WHERE LIFE SETS SAIL',
      subline: 'Discover a new perspective on township living.',
    },
    {
      id: 'hero-2',
      type: 'video',
      src: '/videos/hero2.mp4',
      alt: 'Blu Marina — Live Life by the Bay',
      headline: 'LIVE LIFE BY THE BAY',
      subline: 'A lifestyle inspired by the grandeur of cruise liners.',
    },
  ],
  highlights: [
    {
      id: 'hl-1',
      title: '6.5 Acre Development',
      src: '/highlights/6.5%20acre%20development%20.jpeg',
      alt: 'Blu Marina — 6.5 Acre Development',
      caption: '6.5 Acre Development',
      objectPosition: 'center center',
    },
    {
      id: 'hl-2',
      title: '60+ Amenities',
      src: '/highlights/60-plus-amenities.jpeg',
      alt: 'Blu Marina — 60+ Amenities Clubhouse',
      caption: '60+ Amenities',
      objectPosition: 'center center',
    },
    {
      id: 'hl-3',
      title: 'G+37 Grandeur',
      src: '/highlights/g-plus-37-grandeur.jpeg',
      alt: 'Blu Marina — G+37 Grandeur Tower Elevation',
      caption: 'G+37 Grandeur',
      objectPosition: '70% center',
    },
    {
      id: 'hl-5',
      title: 'The Grand Sky Rooftop',
      src: '/highlights/The%20grand%20sky%20rooftop.jpeg',
      alt: 'Blu Marina — The Grand Sky Rooftop',
      caption: 'The Grand Sky Rooftop',
      objectPosition: 'center center',
    },
    {
      id: 'hl-6',
      title: 'Bay View',
      src: '/highlights/Bay%20View.jpeg',
      alt: 'Blu Marina — Bay View',
      caption: 'Bay View',
      objectPosition: 'center center',
    },
  ],
  amenities: [
    {
      id: 'am-1',
      title: 'Aurelia',
      level: 'Lvl 1 · The Art of Resort Living',
      src: '/amenities/Level-1.jpg.jpeg',
      alt: 'Aurelia — Lvl 1 · The Art of Resort Living',
      objectPosition: '75% center',
    },
    {
      id: 'am-2',
      title: 'Coral Club House',
      level: 'Lvl 2',
      src: '/amenities/Level-2.jpg.jpeg',
      alt: 'Coral Club House — Lvl 2',
      objectPosition: 'center 55%',
    },
    {
      id: 'am-3',
      title: 'Azure',
      level: 'Lvl 3 · Tower A Rooftop',
      src: '/amenities/Level-3.jpg.jpeg',
      alt: 'Azure — Lvl 3 · Tower A Rooftop',
      objectPosition: '62% center',
    },
    {
      id: 'am-4',
      title: 'Oceana',
      level: 'Lvl 4 · Towers B & C',
      src: '/amenities/Level-4.jpg.jpeg',
      alt: 'Oceana — Lvl 4 · Towers B & C',
      objectPosition: 'center center',
    },
    {
      id: 'am-5',
      title: 'Celestia',
      level: 'Lvl 5',
      src: '/amenities/Level-5.jpg.jpeg',
      alt: 'Celestia — Lvl 5',
      objectPosition: 'center bottom',
    },
  ],
  configurations: [
    {
      id: 'cfg-1',
      unitLabel: '2 BED',
      src: '/images/blu-marina.jpg',
      alt: 'Blu Marina — 2 Bed Waterfront Residence',
      objectPosition: '25% center',
    },
    {
      id: 'cfg-2',
      unitLabel: '3 BED',
      src: '/images/overview-terrace.jpg',
      alt: 'Blu Marina — 3 Bed Coastal Terrace Residence',
      objectPosition: '20% center',
    },
    {
      id: 'cfg-3',
      unitLabel: '4 BED',
      src: '/highlights/Bay%20View.jpeg',
      alt: 'Blu Marina — 4 Bed Bay View Residence',
      objectPosition: 'center center',
    },
    {
      id: 'cfg-4',
      unitLabel: 'PENTHOUSE',
      src: '/highlights/The%20grand%20sky%20rooftop.jpeg',
      alt: 'Blu Marina — Penthouse Sky Deck Residence',
      objectPosition: 'center center',
    },
  ],
  actualView: {
    src: '/Actual%20view%20form%20apartment.jpeg',
    alt: 'Actual view from Blu Marina apartment balcony overlooking the river and Kalyan skyline',
    eyebrow: 'ACTUAL VIEW FROM APARTMENT',
    headline: 'A View That Belongs To You',
  },
  locationMap: {
    placeholderLabel: 'Blu Marina Kalyan Connectivity Map (Placeholder — Awaiting Approved Map)',
  },
  brochure: {
    href: null,
    label: 'Official Blu Marina Brochure PDF (Pending Upload)',
  },
};
