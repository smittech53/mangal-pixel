export type DemoThemeId = 'royal-maroon' | 'pastel-botanical' | 'minimalist-gold';
export type GuestPassType = 'close-family' | 'office-colleague';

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
  venueArea: string;
  mapCoordinates: string;
  valetNote: string;
  description: string;
  weatherTip: string;
  accessLevel: 'family-only' | 'all-guests';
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
  accentBg: string;
  accentText: string;
  buttonBg: string;
  buttonText: string;
  accentHex: string;
  subtleBandBg: string;
  weatherSummary: string;
  airportNote: string;
}

export const GENERATED_IMAGES = {
  udaipurPalace: '/src/assets/images/udaipur_royal_palace_1797741333789.jpg',
  goaBotanical: '/src/assets/images/goa_botanical_wedding_1797741333152.jpg',
  modernGold: '/src/assets/images/modern_gold_minimal_1797741334913.jpg',
  haldiMarigold: '/src/assets/images/haldi_marigold_carnival_1797741337343.jpg',
};

export const DEMO_THEMES: Record<DemoThemeId, DemoThemeConfig> = {
  'royal-maroon': {
    id: 'royal-maroon',
    label: 'Royal Maroon (Udaipur)',
    cityTag: 'Udaipur Heritage',
    coupleNames: 'Aarav & Ananya',
    monogram: 'A · A',
    dateHeadline: '12 – 14 February 2027',
    locationHeadline: 'Jagmandir & City Palace, Udaipur',
    heroImage: GENERATED_IMAGES.udaipurPalace,
    heroImagePosition: 'object-[center_18%]',
    welcomeNote:
      'With the blessings of our families, we invite you to celebrate three days of music, rituals, and lakeside hospitality in Udaipur.',
    pageBg: 'bg-[#FDF8F0]',
    surfaceBg: 'bg-white',
    borderColor: 'border-[#D4AF37]/30',
    primaryText: 'text-[#2C1E1A]',
    mutedText: 'text-[#62504A]',
    accentBg: 'bg-[#4A0E17]',
    accentText: 'text-[#4A0E17]',
    buttonBg: 'bg-[#4A0E17] hover:bg-[#3A0A11]',
    buttonText: 'text-[#F3E5AB]',
    accentHex: '#4A0E17',
    subtleBandBg: 'bg-[#F6EDE0]',
    weatherSummary: '24°C sunny afternoons · 12°C crisp lakeside evenings (pack a light shawl)',
    airportNote: 'Maharana Pratap Airport (UDR) — 35 mins via complimentary wedding shuttle.',
  },
  'pastel-botanical': {
    id: 'pastel-botanical',
    label: 'Pastel Botanical (Goa)',
    cityTag: 'South Goa Coast',
    coupleNames: 'Kabir & Meera',
    monogram: 'K · M',
    dateHeadline: '20 – 22 November 2026',
    locationHeadline: 'Casa Bela Vista, South Goa',
    heroImage: GENERATED_IMAGES.goaBotanical,
    heroImagePosition: 'object-center',
    welcomeNote:
      'Sun-drenched verandas, sea breeze, and warm coastal hospitality. Join us in South Goa for an intimate three-day celebration.',
    pageBg: 'bg-[#FAF8F4]',
    surfaceBg: 'bg-white',
    borderColor: 'border-[#5B7065]/25',
    primaryText: 'text-[#24332C]',
    mutedText: 'text-[#55665D]',
    accentBg: 'bg-[#355245]',
    accentText: 'text-[#355245]',
    buttonBg: 'bg-[#355245] hover:bg-[#284036]',
    buttonText: 'text-[#FAF8F4]',
    accentHex: '#355245',
    subtleBandBg: 'bg-[#EEF3EF]',
    weatherSummary: '29°C warm coastal breeze · 22°C balmy evenings (breathable linen & silk)',
    airportNote: 'Dabolim Airport (GOI) — 40 mins scenic coastal transfer provided by concierge.',
  },
  'minimalist-gold': {
    id: 'minimalist-gold',
    label: 'Minimalist Gold (Modern)',
    cityTag: 'New Delhi Editorial',
    coupleNames: 'Rohan & Diya',
    monogram: 'R · D',
    dateHeadline: '05 – 07 December 2026',
    locationHeadline: 'The Travertine Pavilion, Chhatarpur',
    heroImage: GENERATED_IMAGES.modernGold,
    heroImagePosition: 'object-right',
    welcomeNote:
      'Architectural minimalism, candlelight, and timeless ceremonies. Everything you need for our wedding weekend sits right here.',
    pageBg: 'bg-[#FBF9F5]',
    surfaceBg: 'bg-white',
    borderColor: 'border-[#B58E24]/30',
    primaryText: 'text-[#1F1C18]',
    mutedText: 'text-[#61594F]',
    accentBg: 'bg-[#1F1C18]',
    accentText: 'text-[#9A7519]',
    buttonBg: 'bg-[#1F1C18] hover:bg-[#332E27]',
    buttonText: 'text-[#F3E5AB]',
    accentHex: '#9A7519',
    subtleBandBg: 'bg-[#F3EEE4]',
    weatherSummary: '21°C clear winter skies · 11°C evening lawn reception (heaters on site)',
    airportNote: 'Indira Gandhi International Airport (DEL) — 25 mins via NH48 with valet drop-off.',
  },
};

export const DEMO_EVENTS: WeddingEvent[] = [
  {
    id: 'haldi',
    title: 'Haldi Carnival',
    date: 'Friday, 12 Feb',
    time: '10:30 AM – 1:30 PM',
    venue: 'Surya Courtyard Lawn',
    venueArea: 'East Sandstone Pavilion · Gate 2',
    mapCoordinates: '24.5764° N, 73.6835° E',
    valetNote: 'Complimentary valet at East Courtyard Porch',
    description:
      'Sunlit marigold showers, organic turmeric blessings, folk dhol beats, and chilled kesar thandai.',
    weatherTip: 'Bright morning sun — sunglasses and comfortable flats recommended.',
    accessLevel: 'family-only',
    dressCodeTitle: 'Sunlit Marigold & Ivory',
    dressCodeNote:
      'Breezy cotton kurtas, block-print lehengas, or linen drapes in shades of mustard, saffron, and ivory.',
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
    title: 'Mehndi Night',
    date: 'Friday, 12 Feb',
    time: '6:00 PM – 10:30 PM',
    venue: 'Bougainvillea Terrace',
    venueArea: 'Garden Veranda · South Wing',
    mapCoordinates: '24.5758° N, 73.6829° E',
    valetNote: 'Buggy pickup available from main hotel lobby every 5 mins',
    description:
      'Intricate bridal henna artists, acoustic sufi twilight sets, artisan chaat counters, and custom lac bangle bar.',
    weatherTip: 'Pleasant twilight breeze — carry a light embroidered stole.',
    accessLevel: 'family-only',
    dressCodeTitle: 'Botanical Emerald & Blush',
    dressCodeNote:
      'Festive Indo-western silhouettes, printed Nehru jackets, or shararas in sage, emerald, and dusty rose.',
    swatches: [
      { name: 'Emerald', hex: '#265947' },
      { name: 'Sage Leaf', hex: '#7D9B84' },
      { name: 'Dusty Rose', hex: '#C98A8B' },
      { name: 'Champagne', hex: '#E8D3A2' },
    ],
    image: GENERATED_IMAGES.goaBotanical,
    imagePosition: 'object-center',
  },
  {
    id: 'mandap',
    title: 'Mandap Muhurat',
    date: 'Saturday, 13 Feb',
    time: '4:30 PM – 8:00 PM',
    venue: 'Lakeside Jharokha Mandap',
    venueArea: 'Heritage Waterfront · Main Gate',
    mapCoordinates: '24.5677° N, 73.6778° E',
    valetNote: 'Dedicated Baraat assembly at Royal Forecourt at 4:00 PM sharp',
    description:
      'Sunset Baraat procession followed by Vedic pheras under a carved floral mandap overlooking the calm lake.',
    weatherTip: 'Lakeside dusk cools quickly — shawls will also be provided at seating.',
    accessLevel: 'family-only',
    dressCodeTitle: 'Royal Heritage Silk',
    dressCodeNote:
      'Traditional Kanjeevaram sarees, Banarasi weaves, hand-embroidered sherwanis, and heirloom jewellery.',
    swatches: [
      { name: 'Royal Maroon', hex: '#5A1320' },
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
    venue: 'The Grand Durbar Ballroom & Lawn',
    venueArea: 'Royal Promenade · Valet Gate 1',
    mapCoordinates: '24.5769° N, 73.6841° E',
    valetNote: 'Priority express valet drop-off directly at Durbar steps',
    description:
      'An evening of candlelit dining, string quartet melodies, heartfelt toasts, and celebratory dancing under the stars.',
    weatherTip: 'Outdoor heaters arranged across the lawn; formal evening footwear advised.',
    accessLevel: 'all-guests',
    dressCodeTitle: 'Black Tie & Regal Gold',
    dressCodeNote:
      'Structured bandhgalas, tailored tuxedos, metallic tissue sarees, or contemporary evening gowns.',
    swatches: [
      { name: 'Obsidian', hex: '#1E1A18' },
      { name: 'Champagne Gold', hex: '#DFC583' },
      { name: 'Deep Wine', hex: '#4A0E17' },
      { name: 'Pearl', hex: '#F4EFE6' },
    ],
    image: GENERATED_IMAGES.modernGold,
    imagePosition: 'object-right',
  },
];

export const COMPARISON_ITEMS = [
  {
    category: 'Guest Access',
    pdf: 'Lost deep inside WhatsApp chats as a 14 MB document nobody re-downloads.',
    mangal: 'One memorable, instant-loading link (e.g. aaravwedananya.com) that opens cleanly on any phone.',
  },
  {
    category: 'Visual Quality',
    pdf: 'Pinch-to-zoom blurry pages with cramped timings and tiny unreadable text on mobile.',
    mangal: 'Bespoke event artwork tailored to your Haldi, Mehndi, Mandap, and Reception palettes.',
  },
  {
    category: 'Navigation & Attire',
    pdf: 'Guests keep calling your parents on the wedding morning asking for venue pins and dress codes.',
    mangal: 'One-tap Google Maps valet pins, live dress code color swatches, and local weather tips.',
  },
  {
    category: 'Event Privacy',
    pdf: 'You have to design, export, and track 4 separate PDF files for close family vs. office colleagues.',
    mangal: 'PIN-protected guest passes show each guest only the events they are invited to — from one link.',
  },
  {
    category: 'RSVP Management',
    pdf: 'Manual Excel spreadsheets patched together from scattered WhatsApp "Congrats!" replies.',
    mangal: 'Built-in Smart RSVP tracking guest count, event attendance, and Jain/Veg dietary preferences.',
  },
];

export const FEATURES_LIST = [
  {
    id: 'artwork',
    number: '01',
    title: 'Bespoke Event Artwork',
    description:
      'Custom digital illustrations crafted around your actual outfit palette, floral decor moodboard, and heritage venue architecture — never recycled templates.',
    detail: 'Tailored for every ceremony',
    icon: 'palette',
  },
  {
    id: 'privacy',
    number: '02',
    title: 'Smart Event-Specific Privacy',
    description:
      'Share one refined link with everyone while discreet guest passes or 4-digit PINs control who sees intimate Haldi & Pheras versus the Grand Reception.',
    detail: 'Zero awkward separate PDFs',
    icon: 'lock',
  },
  {
    id: 'maps',
    number: '03',
    title: 'One-Tap Venue & Valet Maps',
    description:
      'Direct Google Maps deep links pinned to the exact hotel portico or valet gate, paired with airport transfer timings and concierge contact buttons.',
    detail: 'Exact portico coordinates',
    icon: 'map',
  },
  {
    id: 'wardrobe',
    number: '04',
    title: 'Live Wardrobe & Weather Guide',
    description:
      'Interactive dress-code color swatches, fabric suggestions, and venue-specific weather advisories so every guest arrives dressed comfortably and in sync.',
    detail: 'Visual swatch popups',
    icon: 'shirt',
  },
  {
    id: 'rsvp',
    number: '05',
    title: 'Automated RSVP & Google Sheets Sync',
    description:
      'Capture attendance per ceremony, headcount, arrival flights, and dietary requirements (Pure Veg, Jain, Allergies) synced straight into a live planning sheet.',
    detail: 'Real-time headcount clarity',
    icon: 'check',
  },
  {
    id: 'memory',
    number: '06',
    title: 'Post-Wedding Digital Memory Book',
    description:
      'After the celebrations conclude, your wedding URL transforms into a lasting keepsake housing 9:16 Reels highlights, curated galleries, and guest blessings.',
    detail: 'Keepsake that lives beyond the day',
    icon: 'book',
  },
] as const;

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
    id: 'Digital Wedding Card / E-Kankotri',
    name: 'Digital Wedding Card & E-Kankotri',
    price: '₹2,000',
    paymentUrl: 'https://rzp.io/rzp/mangalpixel-ecard',
    subtitle: 'Simple, elegant mobile wedding card & digital Kankotri ready to share on WhatsApp.',
    turnaround: 'Starting price · Delivered in 2–3 days',
    features: [
      'Clean single-page digital wedding card / E-Kankotri',
      'Couple, parents & family invitation details',
      'Event dates & timings (up to 3 functions)',
      'One-tap Google Maps venue location link',
      'Instant WhatsApp sharing link (no app required)',
    ],
  },
  {
    id: 'Custom Wedding Invitation Website',
    name: 'Custom Wedding Invitation Website',
    price: '₹4,999',
    paymentUrl: 'https://rzp.io/rzp/mangalpixel-invite',
    subtitle: 'Personalized wedding invitation website customized to your family theme and ceremonies.',
    popular: true,
    turnaround: 'Starting price · Draft in 3–5 days',
    features: [
      'Everything in Digital Wedding Card & E-Kankotri',
      'Custom website design matching your wedding colors',
      'All ceremonies (Haldi, Mehndi, Mandap & Reception)',
      'Live countdown timer & dress code guide',
      'Built-in RSVP form for easy guest tracking',
      'Separate event visibility for close family & general guests',
    ],
  },
  {
    id: 'Bespoke Family Wedding Website',
    name: 'Bespoke Family Wedding Website',
    price: '₹8,999',
    paymentUrl: 'https://rzp.io/rzp/mangalpixel-bespoke',
    subtitle: 'Fully customized multi-event wedding invite website tailored to your exact preferences.',
    turnaround: 'Starting price · Custom based on requirements',
    features: [
      'Everything in Custom Wedding Invitation Website',
      'Personal wedding domain (e.g. aaravwedsananya.com)',
      'Custom event artwork & couple photo gallery',
      'Bilingual invite option (English + Hindi / Gujarati)',
      'Guest travel, hotel stay & valet directions guide',
      'Free schedule & timing updates until the wedding day',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Story & Events',
    duration: '10-minute WhatsApp or call brief',
    description:
      'Send us your event schedule, outfit palette, venue names, and any family traditions you want highlighted. No lengthy forms required.',
  },
  {
    number: '02',
    title: 'Design & Interactive Draft',
    duration: 'Review live on your phone in 3–5 days',
    description:
      'Our designers craft your custom artwork and interactive website prototype so you can tap through every transition and RSVP screen on your own phone.',
  },
  {
    number: '03',
    title: 'Go Live & Share',
    duration: 'One sleek link ready for WhatsApp',
    description:
      'Once approved, we publish to your personal wedding URL with private guest passes configured — ready to forward with a rich WhatsApp link preview.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How long does it take to build our wedding website?',
    answer:
      'A Digital Wedding Card & E-Kankotri is delivered within 2 to 3 days. For our Custom Wedding Invitation Website and Bespoke Family Wedding Website packages, we share your first live draft within 3 to 5 days and publish as soon as your family approves the details.',
  },
  {
    question: 'Can we hide certain events from specific guests?',
    answer:
      'Yes. We set up discreet guest passes (unique links or a clean 4-digit PIN) so close family members view all ceremonies like Haldi, Mehndi, and Pheras, while office colleagues or reception-only guests only see the Grand Reception card and RSVP options.',
  },
  {
    question: 'Does it work on both iPhone and Android without an app?',
    answer:
      'Completely. Your guests simply tap the link inside WhatsApp and the entire interactive experience opens instantaneously in Safari or Chrome — no app downloads, no logins, and crisp readability even for elders.',
  },
  {
    question: 'Can we update timings or venue details after sharing the link?',
    answer:
      'Absolutely — that is one of the biggest advantages over static PDFs. If your Baraat moves by 30 minutes or a venue hall changes, just message our team on WhatsApp and we update the live link within minutes so every guest sees the latest schedule.',
  },
  {
    question: 'Do you support NRI and international destination weddings?',
    answer:
      'Yes. We work regularly with couples across the US, UK, UAE, Canada, Australia, and Singapore hosting weddings in Udaipur, Goa, Jaipur, Mumbai, or abroad. We support multi-timezone calendar invites, international travel guides, and seamless online payments.',
  },
];
