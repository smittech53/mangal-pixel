export type DemoThemeId = 'royal-maroon' | 'pastel-botanical' | 'minimalist-gold';
export type ShowcaseCategory = 'websites' | 'videos' | 'ecards';

export interface DressCodeSwatch {
  name: string;
  hex: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  dressCodeTitle: string;
  dressCodeNote: string;
  swatches: DressCodeSwatch[];
  image: string;
  imagePosition?: string;
}

export interface DemoThemeConfig {
  id: DemoThemeId;
  label: string;
  cityTag: string;
  coupleNames: string;
  monogram: string;
  dateHeadline: string;
  locationHeadline: string;
  heroImage: string;
  heroImagePosition: string;
  welcomeNote: string;
  pageBg: string;
  surfaceBg: string;
  borderColor: string;
  primaryText: string;
  mutedText: string;
  accentText: string;
  buttonBg: string;
  buttonText: string;
  subtleBandBg: string;
}

export interface VideoSample {
  id: string;
  title: string;
  category: string;
  duration: string;
  coupleNames: string;
  dateLine: string;
  venueLine: string;
  musicMood: string;
  image: string;
  imagePosition?: string;
  accentTone: string;
  scenes: {
    kicker: string;
    headline: string;
    subline: string;
  }[];
}

export type ECardTemplateCategory =
  | 'all'
  | 'royal-kankotri'
  | 'save-the-date'
  | 'south-indian'
  | 'anand-karaj'
  | 'haldi-reception';

export interface ECardTemplate {
  code: string;
  id: string;
  title: string;
  category: Exclude<ECardTemplateCategory, 'all'>;
  categoryLabel: string;
  tradition: string;
  price: string;
  blessingLine: string;
  coupleNames: string;
  parentsLine: string;
  dateLine: string;
  venueLine: string;
  image: string;
  textTone: 'gold-on-dark' | 'maroon-on-light' | 'photo-scrim';
  contentInsetClass: string;
}

export interface ECardSample {
  id: string;
  title: string;
  styleLabel: string;
  aspectNote: string;
  blessingLine: string;
  coupleNames: string;
  parentsLine: string;
  dateLine: string;
  venueLine: string;
  image: string;
  themeVariant: 'velvet-ivory' | 'emerald-gold' | 'marigold-sandstone';
}

export const GENERATED_IMAGES = {
  celebrationHero: '/src/assets/images/royal_wedding_celebration_hero_1798550174196.jpg',
  udaipurPalace: '/src/assets/images/udaipur_royal_palace_1797741333789.jpg',
  goaBotanical: '/src/assets/images/goa_botanical_wedding_1797741333152.jpg',
  modernGold: '/src/assets/images/modern_gold_minimal_1797741334913.jpg',
  haldiMarigold: '/src/assets/images/haldi_marigold_carnival_1797741337343.jpg',
  royalKankotri: '/src/assets/images/royal_kankotri_card_1798549754947.jpg',
  weddingVideoCouple: '/src/assets/images/wedding_video_couple_1798549755905.jpg',
  emeraldEcard: '/src/assets/images/emerald_ecard_floral_1798549756295.jpg',
  southIndianKalyanam: '/src/assets/images/south_indian_kalyanam_card_1798550785105.jpg',
  punjabiAnandKaraj: '/src/assets/images/punjabi_anand_karaj_card_1798550784854.jpg',
  peacockKankotri: '/src/assets/images/peacock_royal_kankotri_1798550785684.jpg',
  pastelSaveTheDate: '/src/assets/images/pastel_floral_savethedate_1798550786799.jpg',
};

export const CORE_OFFERINGS = [
  {
    id: 'websites' as ShowcaseCategory,
    number: '01',
    title: 'Wedding Invitation Websites',
    tagline: 'One sleek WhatsApp link for every ceremony',
    description:
      'Interactive mobile-first wedding websites featuring custom ceremony cards, live countdowns, one-tap Google Maps directions, and dress code palettes.',
    image: GENERATED_IMAGES.udaipurPalace,
    imagePosition: 'object-[center_18%]',
    ctaLabel: 'Preview Live Websites',
    startingPrice: 'From ₹3,499',
  },
  {
    id: 'videos' as ShowcaseCategory,
    number: '02',
    title: 'Wedding Invitation Videos',
    tagline: '9:16 vertical reels made for WhatsApp & Instagram',
    description:
      'Cinematic Save-the-Date videos, royal palace motion invites, and custom family ceremony reels paired with soulful Indian wedding music and gilded typography.',
    image: GENERATED_IMAGES.weddingVideoCouple,
    imagePosition: 'object-[center_20%]',
    ctaLabel: 'Watch Video Samples',
    startingPrice: 'Custom & Suite Options',
  },
  {
    id: 'ecards' as ShowcaseCategory,
    number: '03',
    title: 'Designer E-Cards & E-Kankotri',
    tagline: 'Timeless digital wedding cards & Shubh Vivah invites',
    description:
      'Heirloom-inspired digital wedding cards, Gujarati & Hindi E-Kankotri, and crisp Save-the-Date cards designed with gold-foil motifs and tappable venue links.',
    image: GENERATED_IMAGES.royalKankotri,
    imagePosition: 'object-center',
    ctaLabel: 'Explore E-Card Templates',
    startingPrice: 'From ₹1,500',
  },
];

export const DEMO_THEMES: Record<DemoThemeId, DemoThemeConfig> = {
  'royal-maroon': {
    id: 'royal-maroon',
    label: 'Udaipur Royal',
    cityTag: 'Udaipur Heritage',
    coupleNames: 'Aarav & Ananya',
    monogram: 'A · A',
    dateHeadline: '12 – 14 February 2027',
    locationHeadline: 'City Palace Courtyard, Udaipur',
    heroImage: GENERATED_IMAGES.udaipurPalace,
    heroImagePosition: 'object-[center_18%]',
    welcomeNote:
      'With the blessings of our elders, we warmly invite you to celebrate three joyful days of rituals, music, and hospitality.',
    pageBg: 'bg-[#FAF5EC]',
    surfaceBg: 'bg-white',
    borderColor: 'border-[#D4AF37]/30',
    primaryText: 'text-[#261714]',
    mutedText: 'text-[#5F4D47]',
    accentText: 'text-[#4A0E17]',
    buttonBg: 'bg-[#4A0E17] hover:bg-[#380910]',
    buttonText: 'text-[#F7E8BA]',
    subtleBandBg: 'bg-[#F2E9DA]',
  },
  'pastel-botanical': {
    id: 'pastel-botanical',
    label: 'Goa Botanical',
    cityTag: 'South Goa Coast',
    coupleNames: 'Kabir & Meera',
    monogram: 'K · M',
    dateHeadline: '20 – 22 November 2026',
    locationHeadline: 'Casa Bela Vista, South Goa',
    heroImage: GENERATED_IMAGES.goaBotanical,
    heroImagePosition: 'object-center',
    welcomeNote:
      'Sunlit verandas, coastal breeze, and heartfelt celebrations. Join our families in South Goa for an intimate wedding weekend.',
    pageBg: 'bg-[#FAF8F4]',
    surfaceBg: 'bg-white',
    borderColor: 'border-[#0F352A]/20',
    primaryText: 'text-[#1E2E27]',
    mutedText: 'text-[#50635A]',
    accentText: 'text-[#0F352A]',
    buttonBg: 'bg-[#0F352A] hover:bg-[#0A261E]',
    buttonText: 'text-[#F7E8BA]',
    subtleBandBg: 'bg-[#EDF3EF]',
  },
  'minimalist-gold': {
    id: 'minimalist-gold',
    label: 'Jaipur Gold',
    cityTag: 'Royal Minimalist',
    coupleNames: 'Rohan & Diya',
    monogram: 'R · D',
    dateHeadline: '05 – 07 December 2026',
    locationHeadline: 'The Travertine Pavilion, Jaipur',
    heroImage: GENERATED_IMAGES.modernGold,
    heroImagePosition: 'object-right',
    welcomeNote:
      'Warm candlelight, sandstone arches, and timeless vows. All event schedules, venue pins, and attire notes are right here.',
    pageBg: 'bg-[#FBF9F5]',
    surfaceBg: 'bg-white',
    borderColor: 'border-[#B58E24]/30',
    primaryText: 'text-[#1F1B17]',
    mutedText: 'text-[#5F574D]',
    accentText: 'text-[#8A6914]',
    buttonBg: 'bg-[#261714] hover:bg-[#3A2420]',
    buttonText: 'text-[#F7E8BA]',
    subtleBandBg: 'bg-[#F2ECE1]',
  },
};

export const DEMO_EVENTS: WeddingEvent[] = [
  {
    id: 'haldi',
    title: 'Haldi Carnival',
    date: 'Friday, 12 Feb',
    time: '10:30 AM Onwards',
    venue: 'Surya Courtyard Lawn',
    description:
      'Sunlit marigold showers, turmeric blessings, folk dhol beats, and chilled kesar thandai.',
    dressCodeTitle: 'Marigold & Ivory',
    dressCodeNote: 'Breezy cotton kurtas, block-print lehengas, or linen drapes in yellow and ivory.',
    swatches: [
      { name: 'Marigold', hex: '#E6A117' },
      { name: 'Turmeric', hex: '#D48A14' },
      { name: 'Warm Ivory', hex: '#F4EBD9' },
      { name: 'Terracotta', hex: '#C2613F' },
    ],
    image: GENERATED_IMAGES.haldiMarigold,
    imagePosition: 'object-center',
  },
  {
    id: 'mehndi',
    title: 'Mehndi & Sangeet',
    date: 'Friday, 12 Feb',
    time: '6:30 PM Onwards',
    venue: 'Bougainvillea Terrace',
    description:
      'Bridal henna, family dance performances, live sufi melodies, and festive chaat counters.',
    dressCodeTitle: 'Emerald & Blush',
    dressCodeNote: 'Festive Indo-western silhouettes, embroidered jackets, or shararas in jewel tones.',
    swatches: [
      { name: 'Emerald', hex: '#0F352A' },
      { name: 'Sage', hex: '#7D9B84' },
      { name: 'Dusty Rose', hex: '#C98A8B' },
      { name: 'Champagne', hex: '#E8D3A2' },
    ],
    image: GENERATED_IMAGES.goaBotanical,
    imagePosition: 'object-center',
  },
  {
    id: 'mandap',
    title: 'Mandap Muhurat & Pheras',
    date: 'Saturday, 13 Feb',
    time: '4:30 PM Onwards',
    venue: 'Lakeside Jharokha Mandap',
    description:
      'Royal Baraat arrival followed by sacred Vedic pheras under a carved floral mandap.',
    dressCodeTitle: 'Royal Heritage Silk',
    dressCodeNote: 'Traditional Kanjeevaram sarees, Banarasi weaves, and classic silk sherwanis.',
    swatches: [
      { name: 'Royal Maroon', hex: '#4A0E17' },
      { name: 'Antique Gold', hex: '#D4AF37' },
      { name: 'Raw Silk', hex: '#EFE3CE' },
      { name: 'Vermilion', hex: '#9E2A2B' },
    ],
    image: GENERATED_IMAGES.udaipurPalace,
    imagePosition: 'object-[center_18%]',
  },
  {
    id: 'reception',
    title: 'Grand Reception',
    date: 'Sunday, 14 Feb',
    time: '7:30 PM Onwards',
    venue: 'The Grand Durbar Ballroom',
    description:
      'Candlelit royal dinner, heartfelt toasts, and an evening of music celebrating the newlyweds.',
    dressCodeTitle: 'Regal Evening Gold',
    dressCodeNote: 'Tailored bandhgalas, evening gowns, or shimmering gold-tissue sarees.',
    swatches: [
      { name: 'Velvet Black', hex: '#1E1A18' },
      { name: 'Champagne Gold', hex: '#DFC583' },
      { name: 'Deep Wine', hex: '#4A0E17' },
      { name: 'Pearl Ivory', hex: '#F4EFE6' },
    ],
    image: GENERATED_IMAGES.modernGold,
    imagePosition: 'object-right',
  },
];

export const VIDEO_SAMPLES: VideoSample[] = [
  {
    id: 'royal-palace-reel',
    title: 'Royal Palace Save-the-Date',
    category: 'Cinematic 9:16 WhatsApp Video',
    duration: '0:35',
    coupleNames: 'Aarav & Ananya',
    dateLine: '12 – 14 February 2027',
    venueLine: 'Udaipur, Rajasthan',
    musicMood: 'Soft Shehnai & Flute Instrumental',
    image: GENERATED_IMAGES.weddingVideoCouple,
    imagePosition: 'object-center',
    accentTone: '#D4AF37',
    scenes: [
      {
        kicker: 'SHREE GANESHAYA NAMAH',
        headline: 'Save The Date',
        subline: 'Two families, one timeless celebration',
      },
      {
        kicker: 'TOGETHER WITH THEIR FAMILIES',
        headline: 'Aarav & Ananya',
        subline: '12 · 13 · 14 February 2027',
      },
      {
        kicker: 'HALDI · SANGEET · SHUBH VIVAH',
        headline: 'City Palace, Udaipur',
        subline: 'Formal invitation & link to follow',
      },
    ],
  },
  {
    id: 'marigold-haldi-reel',
    title: 'Festive Multi-Event Video Invite',
    category: 'Haldi · Mehndi · Wedding Reel',
    duration: '0:45',
    coupleNames: 'Dev & Kriti',
    dateLine: '18 – 20 January 2027',
    venueLine: 'Jaipur Heritage Courtyard',
    musicMood: 'Acoustic Folk & Dhol Beats',
    image: GENERATED_IMAGES.haldiMarigold,
    imagePosition: 'object-center',
    accentTone: '#F7E8BA',
    scenes: [
      {
        kicker: 'YOU ARE CORDIALLY INVITED',
        headline: 'Dev & Kriti',
        subline: 'A joyful celebration of love & tradition',
      },
      {
        kicker: 'DAY 1 · 18 JAN · 10:30 AM',
        headline: 'Haldi & Mehndi',
        subline: 'Marigold Lawn · Dress in Yellow & Green',
      },
      {
        kicker: 'DAY 2 · 19 JAN · 7:00 PM',
        headline: 'Shubh Vivah & Dinner',
        subline: 'Jaipur Heritage Courtyard · Valet Gate 1',
      },
    ],
  },
  {
    id: 'emerald-evening-reel',
    title: 'Emerald Couture Reception Reel',
    category: 'Luxury Animated Motion Card',
    duration: '0:30',
    coupleNames: 'Rohan & Diya',
    dateLine: '06 December 2026',
    venueLine: 'Taj Lands End, Mumbai',
    musicMood: 'Warm Violin & Sitar Fusion',
    image: GENERATED_IMAGES.emeraldEcard,
    imagePosition: 'object-center',
    accentTone: '#E9D18C',
    scenes: [
      {
        kicker: 'THE MEHTA & KAPOOR FAMILIES',
        headline: 'Grand Reception',
        subline: 'An evening of dining, music & blessings',
      },
      {
        kicker: 'CELEBRATING THE NEWLYWEDS',
        headline: 'Rohan & Diya',
        subline: 'Sunday, 6th December · 7:30 PM Onwards',
      },
      {
        kicker: 'VENUE & HOSPITALITY',
        headline: 'Taj Lands End, Mumbai',
        subline: 'Tap WhatsApp link for Google Maps Pin',
      },
    ],
  },
];

export const ECARD_SAMPLES: ECardSample[] = [
  {
    id: 'royal-kankotri',
    title: 'Royal Velvet E-Kankotri',
    styleLabel: 'Traditional Shubh Vivah Card',
    aspectNote: 'HD Mobile Card + WhatsApp PDF',
    blessingLine: '॥ श्री गणेशाय नमः ॥',
    coupleNames: 'Aarav & Ananya',
    parentsLine: 'Smt. Meena & Shri Rajeshwar Sharma cordially invite you',
    dateLine: 'Saturday, 13th February 2027 · 4:30 PM',
    venueLine: 'City Palace Courtyard, Udaipur',
    image: GENERATED_IMAGES.royalKankotri,
    themeVariant: 'velvet-ivory',
  },
  {
    id: 'emerald-lotus-card',
    title: 'Emerald Gold Lotus E-Card',
    styleLabel: 'Save-the-Date & Reception Card',
    aspectNote: 'Gold-Foil Aesthetic · Clickable Map Link',
    blessingLine: 'TOGETHER WITH THEIR FAMILIES',
    coupleNames: 'Rohan & Diya',
    parentsLine: 'Request the honour of your presence at their Wedding Reception',
    dateLine: 'Sunday, 6th December 2026 · 7:30 PM',
    venueLine: 'The Grand Ballroom, New Delhi',
    image: GENERATED_IMAGES.emeraldEcard,
    themeVariant: 'emerald-gold',
  },
  {
    id: 'marigold-haldi-card',
    title: 'Sunlit Marigold Ceremony Card',
    styleLabel: 'Haldi & Mehndi Function E-Card',
    aspectNote: 'Matching Multi-Function Card Set',
    blessingLine: 'LET THE CELEBRATIONS BEGIN',
    coupleNames: 'Kabir & Meera',
    parentsLine: 'Join us for Haldi showers, folk music & festive afternoon lunch',
    dateLine: 'Friday, 20th November 2026 · 11:00 AM',
    venueLine: 'Surya Courtyard Lawn, South Goa',
    image: GENERATED_IMAGES.haldiMarigold,
    themeVariant: 'marigold-sandstone',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  paymentUrl: string;
  subtitle: string;
  popular?: boolean;
  turnaround: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'Digital E-Card & E-Kankotri',
    name: 'Digital E-Card & E-Kankotri',
    price: '₹1,500',
    paymentUrl: 'https://rzp.io/rzp/mangalpixel-ecard',
    subtitle: 'Designer wedding card, Save-the-Date, or traditional E-Kankotri ready for WhatsApp.',
    turnaround: 'Starting price · Delivered in 2–3 days',
    features: [
      'Custom digital wedding card / E-Kankotri design',
      'Couple, parents & family invitation details',
      'Event dates & timings (up to 3 functions)',
      'Clickable Google Maps venue location link',
      'Crisp HD WhatsApp-ready format (no app needed)',
    ],
  },
  {
    id: 'Wedding Invitation Website',
    name: 'Wedding Invitation Website',
    price: '₹3,499',
    paymentUrl: 'https://rzp.io/rzp/mangalpixel-invite',
    subtitle: 'Personalized interactive wedding invitation website crafted around your wedding theme.',
    popular: true,
    turnaround: 'Starting price · Live draft in 3–5 days',
    features: [
      'Everything in Digital E-Card & E-Kankotri',
      'Custom mobile-first wedding invitation website',
      'All ceremonies (Haldi, Mehndi, Mandap & Reception)',
      'Live countdown timer & dress code color guide',
    ],
  },
  {
    id: 'Complete Wedding Suite',
    name: 'Complete Wedding Suite',
    price: '₹8,999',
    paymentUrl: 'https://rzp.io/rzp/mangalpixel-bespoke',
    subtitle: 'Website + 9:16 Wedding Invitation Video + Matching E-Kankotri Cards in one royal theme.',
    turnaround: 'Starting price · Varies by customization',
    features: [
      'Custom Wedding Invitation Website + Personal Domain',
      '9:16 Vertical Wedding Invitation / Save-the-Date Video',
      'Matching set of E-Kankotri & Ceremony E-Cards',
      'Bilingual option (English + Hindi / Gujarati)',
      'Couple photo gallery & guest travel directions',
      'Free timing & detail updates until the wedding day',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Details or Template Code',
    duration: '10-minute chat',
    description:
      'Pick a template code (like MP-01) or send your wedding dates, ceremony list, and preferred style — royal, floral, or traditional Kankotri.',
  },
  {
    number: '02',
    title: 'Preview Your Live Sample',
    duration: 'Ready in 2–5 days',
    description:
      'We design your website, invitation video, or E-Kankotri and share a live preview on your phone for family review and edits.',
  },
  {
    number: '03',
    title: 'Share Effortlessly With Guests',
    duration: 'One tap on WhatsApp',
    description:
      'Receive your final HD E-Cards, vertical wedding video, or live website link — polished and ready to forward to every relative and friend.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is included in the ₹1,500 starting package?',
    answer:
      'Starting at ₹1,500, we craft a bespoke Digital Wedding Card / E-Kankotri customized with your family names, ceremony timings, and clickable venue map links. Pricing increases simply based on extra pages, videos, or website customization you choose.',
  },
  {
    question: 'Can we order only a Wedding Invitation Video or only E-Cards?',
    answer:
      'Yes! You can pick any E-Card template code and DM us on Instagram (@mangalpixel), order a standalone 9:16 Wedding Invitation Video, a Wedding Invitation Website, or combine all three in one matching royal suite.',
  },
  {
    question: 'Do you make invites in Hindi, Gujarati, or regional languages?',
    answer:
      'Absolutely. We design traditional E-Kankotri and bilingual wedding websites in English, Hindi, Gujarati, Marathi, and other Indian languages so elders and younger guests alike enjoy reading them.',
  },
  {
    question: 'How fast can we get our wedding invitation ready?',
    answer:
      'Digital E-Cards and E-Kankotri are delivered in 2 to 3 days. Custom Wedding Invitation Websites and Invitation Videos take 3 to 5 days for the first preview, with fast revisions before your auspicious sharing date.',
  },
];

export const ECARD_CATEGORIES: { id: ECardTemplateCategory; label: string }[] = [
  { id: 'all', label: 'All E-Cards' },
  { id: 'royal-kankotri', label: 'Royal Kankotri' },
  { id: 'save-the-date', label: 'Save the Date' },
  { id: 'south-indian', label: 'South Indian' },
  { id: 'anand-karaj', label: 'Anand Karaj' },
  { id: 'haldi-reception', label: 'Haldi & Reception' },
];

export const ECARD_TEMPLATES: ECardTemplate[] = [
  {
    code: 'MP-01',
    id: 'mp-01-peacock-kankotri',
    title: 'Royal Peacock Jharokha Kankotri',
    category: 'royal-kankotri',
    categoryLabel: 'Royal Kankotri',
    tradition: 'Gujarati · Marwari · North Indian',
    price: '₹1,500',
    blessingLine: '॥ श्री गणेशाय नमः ॥',
    coupleNames: 'Aarav & Ananya',
    parentsLine: 'Smt. Meena & Shri Rajeshwar Mehta invite you',
    dateLine: 'Sat, 13 Feb 2027 · 4:30 PM',
    venueLine: 'City Palace Courtyard, Udaipur',
    image: GENERATED_IMAGES.peacockKankotri,
    textTone: 'gold-on-dark',
    contentInsetClass: 'pt-[37%] pb-[24%] px-[24%]',
  },
  {
    code: 'MP-02',
    id: 'mp-02-temple-kalyanam',
    title: 'Temple Gopuram Kalyanam',
    category: 'south-indian',
    categoryLabel: 'South Indian',
    tradition: 'Tamil · Telugu · Kannada Muhurtham',
    price: '₹1,500',
    blessingLine: 'SHUBHA MUHURTHAM',
    coupleNames: 'Karthik & Lakshmi',
    parentsLine: 'Together with their parents seek your blessings',
    dateLine: 'Sun, 21 Feb 2027 · 9:15 AM',
    venueLine: 'Sri Kapaleeshwarar Mandapam, Chennai',
    image: GENERATED_IMAGES.southIndianKalyanam,
    textTone: 'gold-on-dark',
    contentInsetClass: 'pt-[38%] pb-[24%] px-[26%]',
  },
  {
    code: 'MP-03',
    id: 'mp-03-blush-anand-karaj',
    title: 'Blush Lotus Anand Karaj',
    category: 'anand-karaj',
    categoryLabel: 'Anand Karaj',
    tradition: 'Sikh · Punjabi Morning Ceremony',
    price: '₹1,500',
    blessingLine: 'ੴ IK ONKAR',
    coupleNames: 'Kabir & Simran',
    parentsLine: 'Cordially invite you to their Anand Karaj',
    dateLine: 'Sat, 06 Mar 2027 · 10:30 AM',
    venueLine: 'Gurudwara Sahib & Rose Lawn, Chandigarh',
    image: GENERATED_IMAGES.punjabiAnandKaraj,
    textTone: 'maroon-on-light',
    contentInsetClass: 'pt-[41%] pb-[18%] px-[21%]',
  },
  {
    code: 'MP-04',
    id: 'mp-04-pastel-savethedate',
    title: 'Peach Rose Cotton Save-the-Date',
    category: 'save-the-date',
    categoryLabel: 'Save the Date',
    tradition: 'Modern Minimal · Destination Wedding',
    price: '₹1,500',
    blessingLine: 'SAVE THE DATE',
    coupleNames: 'Rohan & Diya',
    parentsLine: 'Are tying the knot — formal invite to follow',
    dateLine: '05 – 07 December 2026',
    venueLine: 'Jaipur, Rajasthan',
    image: GENERATED_IMAGES.pastelSaveTheDate,
    textTone: 'maroon-on-light',
    contentInsetClass: 'pt-[35%] pb-[26%] px-[24%]',
  },
  {
    code: 'MP-05',
    id: 'mp-05-emerald-lotus',
    title: 'Emerald Gold Lotus Reception',
    category: 'haldi-reception',
    categoryLabel: 'Haldi & Reception',
    tradition: 'Grand Reception · Cocktail Evening',
    price: '₹1,500',
    blessingLine: 'GRAND RECEPTION',
    coupleNames: 'Vikram & Tara',
    parentsLine: 'Join us for dinner, music & warm toasts',
    dateLine: 'Sun, 14 Feb 2027 · 7:30 PM',
    venueLine: 'Taj Lands End, Mumbai',
    image: GENERATED_IMAGES.emeraldEcard,
    textTone: 'gold-on-dark',
    contentInsetClass: 'pt-[33%] pb-[25%] px-[24%]',
  },
  {
    code: 'MP-06',
    id: 'mp-06-velvet-wax-kankotri',
    title: 'Maroon Velvet Wax-Seal Kankotri',
    category: 'royal-kankotri',
    categoryLabel: 'Royal Kankotri',
    tradition: 'Classic Gujarati · Heritage Stationery',
    price: '₹1,500',
    blessingLine: '॥ શુભ વિવાહ ॥',
    coupleNames: 'Dev & Kriti',
    parentsLine: 'With the blessings of elders, please grace the occasion',
    dateLine: 'Fri, 19 Feb 2027 · 6:00 PM',
    venueLine: 'Courtyard Palace, Ahmedabad',
    image: GENERATED_IMAGES.royalKankotri,
    textTone: 'photo-scrim',
    contentInsetClass: 'pt-[24%] pb-[20%] px-[16%]',
  },
  {
    code: 'MP-07',
    id: 'mp-07-marigold-haldi',
    title: 'Sunlit Marigold Haldi Invite',
    category: 'haldi-reception',
    categoryLabel: 'Haldi & Reception',
    tradition: 'Haldi Carnival · Mehndi Morning',
    price: '₹1,500',
    blessingLine: 'HALDI CARNIVAL',
    coupleNames: 'Arjun & Nisha',
    parentsLine: 'Come dressed in marigold yellow & warm ivory',
    dateLine: 'Fri, 12 Feb 2027 · 10:30 AM',
    venueLine: 'Surya Sandstone Courtyard, Jaipur',
    image: GENERATED_IMAGES.haldiMarigold,
    textTone: 'photo-scrim',
    contentInsetClass: 'pt-[22%] pb-[18%] px-[14%]',
  },
  {
    code: 'MP-08',
    id: 'mp-08-goa-savethedate',
    title: 'Coastal Palms Save-the-Date',
    category: 'save-the-date',
    categoryLabel: 'Save the Date',
    tradition: 'Goa Beach · Botanical Destination',
    price: '₹1,500',
    blessingLine: 'WE ARE GETTING MARRIED',
    coupleNames: 'Siddharth & Riya',
    parentsLine: 'Pack your resort wear for three days by the sea',
    dateLine: '20 – 22 November 2026',
    venueLine: 'Casa Bela Vista, South Goa',
    image: GENERATED_IMAGES.goaBotanical,
    textTone: 'photo-scrim',
    contentInsetClass: 'pt-[22%] pb-[18%] px-[14%]',
  },
  {
    code: 'MP-09',
    id: 'mp-09-travertine-reception',
    title: 'Candlelit Travertine Reception',
    category: 'haldi-reception',
    categoryLabel: 'Haldi & Reception',
    tradition: 'Contemporary Luxury · Evening Gala',
    price: '₹1,500',
    blessingLine: 'RECEPTION DINNER',
    coupleNames: 'Pranav & Isha',
    parentsLine: 'Request the pleasure of your company',
    dateLine: 'Sat, 12 Dec 2026 · 8:00 PM',
    venueLine: 'The Travertine Pavilion, New Delhi',
    image: GENERATED_IMAGES.modernGold,
    textTone: 'photo-scrim',
    contentInsetClass: 'pt-[22%] pb-[18%] px-[14%]',
  },
];
