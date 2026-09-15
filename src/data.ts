export interface RecipientPlan {
  group: string;
  items: string;
  rationale?: string;
}

export interface BudgetRow {
  id: string;
  item: string;
  verifiedRange: string;
  workingBudget: string;
  targetGroup: string;
  avgPrice: number;
}

export interface VendorOffering {
  category: string;
  items: string;
  priceGuide?: string;
  notes?: string;
}

export interface UnifiedVendor {
  id: string;
  name: string;
  url: string;
  tagline: string;
  description: string;
  whatTheyProvide: string[];
  offerings: VendorOffering[];
  pricingSummary: string;
  location: string;
  turnaround?: string;
  minimumOrder?: string;
  paymentTerms?: string;
  highlights: string[];
  caveats?: string[];
}

export interface CalculatorItem {
  id: string;
  label: string;
  category: 'Chief Guest' | 'Contributors & Vendors' | 'VIP Gifts' | 'Event & Operations' | 'Prizes & Awards' | 'Custom';
  avgPrice: number;
  unitPrice: number;
  quantity: number;
  note?: string;
}

export interface SponsorTier {
  tier: string;
  contribution: number;
  color: string;
  count: number;
  perks: string[];
}

export interface ParticipantGroup {
  group: string;
  count: string;
  category: 'Guests' | 'Sponsors' | 'Stalls' | 'Winners' | 'Management' | 'Collaborators';
}

// ────────────────────────────────────────────────────────────
// PARTICIPANTS & GUEST LIST
// ────────────────────────────────────────────────────────────
export const PARTICIPANT_GROUPS: ParticipantGroup[] = [
  { group: 'Chief Guest', count: '1', category: 'Guests' },
  { group: 'VIPs', count: '15', category: 'Guests' },
  { group: 'Guest Speakers / Judges', count: '6', category: 'Guests' },
  { group: 'Bootcamp Mentors', count: '3–5', category: 'Guests' },
  { group: 'Startups', count: '7', category: 'Stalls' },
  { group: 'Student Stalls', count: '7', category: 'Stalls' },
  { group: 'Vendors', count: '8', category: 'Stalls' },
  { group: 'Silver Sponsors', count: '5', category: 'Sponsors' },
  { group: 'Gold Sponsor', count: '1', category: 'Sponsors' },
  { group: 'Platinum Sponsor', count: '1', category: 'Sponsors' },
  { group: 'Collaborators (incl. Debating Society)', count: '2+', category: 'Collaborators' },
  { group: 'Bootcamp Student Winners', count: '3', category: 'Winners' },
  { group: 'Discussion Module Winners', count: '3', category: 'Winners' },
  { group: 'Hack the Box Winner', count: '1 team', category: 'Winners' },
  { group: 'Treasure Hunt Winning Team', count: '1 team', category: 'Winners' },
  { group: 'Mini Games Participants / Winners', count: 'Variable', category: 'Winners' },
  { group: 'Bootcamp Management Members', count: '6', category: 'Management' },
  { group: 'Facility Members', count: '10', category: 'Management' },
  { group: 'Management Members', count: '60', category: 'Management' },
];

// ────────────────────────────────────────────────────────────
// SPONSORSHIP TIERS (from Sponsorship & Community Outreach Head)
// ────────────────────────────────────────────────────────────
export const SPONSOR_TIERS: SponsorTier[] = [
  {
    tier: 'VIP',
    contribution: 5000,
    count: 15,
    color: 'var(--bar-peer)',
    perks: ['VIP access pass', 'Name in event program', 'Social media mention']
  },
  {
    tier: 'Startup',
    contribution: 10000,
    count: 7,
    color: 'var(--accent)',
    perks: ['Stall at event', 'Logo on flexes', 'Social media feature', 'Certificate of participation']
  },
  {
    tier: 'Student Stall',
    contribution: 2000,
    count: 7,
    color: 'var(--good)',
    perks: ['Student stall space', 'Certificate of participation']
  },
  {
    tier: 'Vendor',
    contribution: 30000,
    count: 8,
    color: 'var(--bar-big)',
    perks: ['Vendor stall', 'Logo on standee', 'Social media promotion', 'Certificate']
  },
  {
    tier: 'Silver',
    contribution: 45000,
    count: 5,
    color: '#9CA3AF',
    perks: ['Logo on main flex', 'Standee at venue', 'Social media campaign', 'Certificate', 'VIP seating']
  },
  {
    tier: 'Gold',
    contribution: 60000,
    count: 1,
    color: '#F59E0B',
    perks: ['Premium logo placement', 'Dedicated standee', 'Stage mention', 'Social media campaign', 'VIP seating', 'Shield of appreciation']
  },
  {
    tier: 'Platinum',
    contribution: 85000,
    count: 1,
    color: '#E5E7EB',
    perks: ['Title sponsor branding on all material', 'Premium standee', 'Stage presence slot', 'Full social media campaign', 'Dedicated seating section', 'Premium shield', 'Brochure back cover']
  }
];

// Projected sponsorship income breakdown
export const SPONSORSHIP_INCOME = {
  vips:         { label: 'VIPs (15 × 5k)',           amount: 75000  },
  startups:     { label: 'Startups (7 × 10k)',        amount: 70000  },
  studentStalls:{ label: 'Student Stalls (7 × 2k)',   amount: 14000  },
  vendors:      { label: 'Vendors (8 × 30k)',         amount: 240000 },
  silver:       { label: 'Silver Sponsors (5 × 45k)', amount: 225000 },
  gold:         { label: 'Gold Sponsor (1 × 60k)',    amount: 60000  },
  platinum:     { label: 'Platinum Sponsor (1 × 85k)',amount: 85000  },
  total: 769000
};

export const RECIPIENT_PLAN: RecipientPlan[] = [
  {
    group: 'Chief Guest',
    items: 'Premium Shield (Rs. 5,000) + Fresh Flower Bouquet (Rs. 2,000)',
    rationale: 'Top dignitary acknowledgment pairing a permanent keepsake with ceremonial flowers.'
  },
  {
    group: 'Contributors, Sponsors & Judges',
    items: 'Standard Honor Shield (Rs. 3,000 each) — 46 shields total',
    rationale: 'Official institutional appreciation for partners, sponsors, collaborators, Hack the Box team (×2), and judges (×3).'
  },
  {
    group: 'Guest Speakers / Judges',
    items: 'Premium Speaker Shield (Rs. 5,000 each) — 6 shields',
    rationale: '6 guest speakers & judges each receive a premium shield and certificate.'
  },
  {
    group: 'VIPs & Remaining Delegates',
    items: 'Custom Metal Pen Set (Rs. 2,000 each) — 15 pens with packaging',
    rationale: 'High utility branded keepsakes for 15 VIPs. Includes premium custom packaging.'
  }
];

export const DEFAULT_CALCULATOR_ITEMS: CalculatorItem[] = [
  // ── Chief Guest ──
  {
    id: 'chief-shield',
    label: 'Chief Guest Shield (Premium)',
    category: 'Chief Guest',
    avgPrice: 5000,
    unitPrice: 5000,
    quantity: 1,
    note: 'Premium shield for the Chief Guest'
  },
  {
    id: 'chief-flowers',
    label: 'Fresh Flower Bouquet',
    category: 'Chief Guest',
    avgPrice: 2000,
    unitPrice: 2000,
    quantity: 1,
    note: 'Hand-tied fresh bouquet for Chief Guest stage welcome'
  },

  // ── Contributors & Vendors ──
  {
    id: 'std-shield',
    label: 'Normal Shields',
    category: 'Contributors & Vendors',
    avgPrice: 3000,
    unitPrice: 3000,
    quantity: 46,
    note: '2 for Hack the Box team, 2 for collaborators, 3 for judges, rest for sponsors/contributors'
  },
  {
    id: 'guest-speaker-shields',
    label: 'Guest Speaker / Judge Shields (Premium)',
    category: 'Contributors & Vendors',
    avgPrice: 5000,
    unitPrice: 5000,
    quantity: 6,
    note: '6 guest speakers & judges @ Rs. 5,000 each = Rs. 30,000'
  },
  {
    id: 'startup-winner-shield',
    label: 'Startup Winner Shield',
    category: 'Contributors & Vendors',
    avgPrice: 3000,
    unitPrice: 3000,
    quantity: 1,
    note: 'Special shield for startup competition winner'
  },
  {
    id: 'certificates',
    label: 'Event Certificates',
    category: 'Contributors & Vendors',
    avgPrice: 500,
    unitPrice: 500,
    quantity: 13,
    note: '13 certificates @ Rs. 500 each — bootcamp mentors, winners, management members'
  },

  // ── VIP Gifts ──
  {
    id: 'custom-pens',
    label: 'Custom Pens & Packaging',
    category: 'VIP Gifts',
    avgPrice: 2000,
    unitPrice: 2000,
    quantity: 15,
    note: '15 custom pens @ Rs. 2,000 each with premium packaging for VIPs'
  },

  // ── Event & Operations ──
  {
    id: 'flexes-standees',
    label: 'Flexes & Standees Printing',
    category: 'Event & Operations',
    avgPrice: 31407,
    unitPrice: 31407,
    quantity: 1,
    note: 'IBM Wall (20×30ft), Chemical Seminar Hall (18×5ft), Transport Hall (16×7ft), 25 standees @ Rs. 29/sq ft'
  },
  {
    id: 'standee-frames',
    label: 'Standee Frames (25 frames)',
    category: 'Event & Operations',
    avgPrice: 33720,
    unitPrice: 33720,
    quantity: 1,
    note: '7 startup frames 2×4ft @ Rs. 960 + 18 frames 2.5×5ft @ Rs. 1,500'
  },
  {
    id: 'stall-essentials',
    label: 'Stall Essentials (15 stalls, 2 days)',
    category: 'Event & Operations',
    avgPrice: 20700,
    unitPrice: 20700,
    quantity: 1,
    note: '30 stall-days @ Rs. 690/day (Rs. 450 table/cloth + Rs. 240 chairs)'
  },
  {
    id: 'refreshments',
    label: 'Refreshments (60 people)',
    category: 'Event & Operations',
    avgPrice: 15000,
    unitPrice: 15000,
    quantity: 1,
    note: 'Biryani Rs. 200/person + Water bottle Rs. 50/person × 60 people'
  },
  {
    id: 'brochures',
    label: 'Brochures',
    category: 'Event & Operations',
    avgPrice: 600,
    unitPrice: 600,
    quantity: 1,
    note: '20 brochures × Rs. 30 each'
  },
  {
    id: 'balloons',
    label: 'Balloons',
    category: 'Event & Operations',
    avgPrice: 1000,
    unitPrice: 1000,
    quantity: 1,
    note: '5 packs × Rs. 200 each'
  },
  {
    id: 'event-jackets',
    label: 'Event Jackets',
    category: 'Event & Operations',
    avgPrice: 2500,
    unitPrice: 2500,
    quantity: 30,
    note: '30 society members × Rs. 2,500 per jacket = Rs. 75,000'
  },
  {
    id: 'projector-extras',
    label: 'Projector Screen & Other Extras',
    category: 'Event & Operations',
    avgPrice: 20000,
    unitPrice: 20000,
    quantity: 1,
    note: 'Projector screen and miscellaneous event setup extras'
  },

  // ── Prizes & Awards ──
  {
    id: 'treasure-hunt',
    label: 'Treasure Hunt Prize',
    category: 'Prizes & Awards',
    avgPrice: 14000,
    unitPrice: 14000,
    quantity: 1,
    note: 'Prize for Treasure Hunt winning team'
  },
  {
    id: 'arcane-winner',
    label: 'Arcane Winner Prize',
    category: 'Prizes & Awards',
    avgPrice: 63900,
    unitPrice: 63900,
    quantity: 1,
    note: 'Grand prize for Arcane competition winner'
  },
  {
    id: 'startup-winner-prize',
    label: 'Startup Winner Prize',
    category: 'Prizes & Awards',
    avgPrice: 22000,
    unitPrice: 22000,
    quantity: 1,
    note: '1st place startup competition cash prize'
  },
  {
    id: 'startup-runnerup-prize',
    label: 'Startup Runner-up Prize',
    category: 'Prizes & Awards',
    avgPrice: 12000,
    unitPrice: 12000,
    quantity: 1,
    note: 'Runner-up startup competition cash prize'
  },
  {
    id: 'mini-games',
    label: 'Mini Games Prizes',
    category: 'Prizes & Awards',
    avgPrice: 5000,
    unitPrice: 5000,
    quantity: 1,
    note: 'Prize pool for mini game participants and winners'
  },
  {
    id: 'tech-competition',
    label: 'Tech Competition Prizes',
    category: 'Prizes & Awards',
    avgPrice: 4000,
    unitPrice: 4000,
    quantity: 1,
    note: '2 competitions: 2 winners × Rs. 2,000 + 2 runners-up × Rs. 1,000. Winners also get Hack the Box vouchers (worth $25 each).'
  }
];

export const BUDGET_TABLE: BudgetRow[] = [
  {
    id: 'budget-shield-cg',
    item: 'Chief Guest Shield (Premium)',
    verifiedRange: 'PKR 5,000',
    workingBudget: 'PKR 5,000',
    targetGroup: 'Chief Guest',
    avgPrice: 5000
  },
  {
    id: 'budget-flowers',
    item: 'Flower Bouquet',
    verifiedRange: 'PKR 1,300 to 7,500',
    workingBudget: 'PKR 2,000',
    targetGroup: 'Chief Guest',
    avgPrice: 2000
  },
  {
    id: 'budget-shield-std',
    item: 'Normal Shields (×46)',
    verifiedRange: 'PKR 3,000 / shield',
    workingBudget: 'PKR 135,000',
    targetGroup: 'Contributors & Vendors',
    avgPrice: 3000
  },
  {
    id: 'budget-shield-speaker',
    item: 'Guest Speaker Shields (×6)',
    verifiedRange: 'PKR 5,000 / shield',
    workingBudget: 'PKR 30,000',
    targetGroup: 'Guest Speakers / Judges',
    avgPrice: 5000
  },
  {
    id: 'budget-cert',
    item: 'Certificates (×13)',
    verifiedRange: 'PKR 500 / cert',
    workingBudget: 'PKR 6,500',
    targetGroup: 'Bootcamp & Winners',
    avgPrice: 500
  },
  {
    id: 'budget-pen',
    item: 'Custom Pens & Packaging (×15)',
    verifiedRange: 'PKR 2,000 / pen',
    workingBudget: 'PKR 30,000',
    targetGroup: 'VIPs',
    avgPrice: 2000
  },
  {
    id: 'budget-flex',
    item: 'Flexes & Standees Printing',
    verifiedRange: 'PKR 29 / sq ft',
    workingBudget: 'PKR 31,407',
    targetGroup: 'Event Setup',
    avgPrice: 31407
  },
  {
    id: 'budget-frames',
    item: 'Standee Frames (×25)',
    verifiedRange: 'Rs. 960–1,500 / frame',
    workingBudget: 'PKR 33,720',
    targetGroup: 'Event Setup',
    avgPrice: 33720
  },
  {
    id: 'budget-stalls',
    item: 'Stall Essentials (15 stalls × 2 days)',
    verifiedRange: 'PKR 690 / stall-day',
    workingBudget: 'PKR 20,700',
    targetGroup: 'Stall Participants',
    avgPrice: 20700
  },
  {
    id: 'budget-jackets',
    item: 'Event Jackets (×30)',
    verifiedRange: 'PKR 2,500 / jacket',
    workingBudget: 'PKR 75,000',
    targetGroup: 'Society Members',
    avgPrice: 2500
  },
  {
    id: 'budget-arcane',
    item: 'Arcane Winner Prize',
    verifiedRange: 'PKR 63,900',
    workingBudget: 'PKR 63,900',
    targetGroup: 'Arcane Competition',
    avgPrice: 63900
  }
];

export const UNIFIED_VENDORS: UnifiedVendor[] = [
  {
    id: 'vendor-toobas',
    name: 'Toobas.pk',
    url: 'https://www.toobas.pk/collections/corporate-gifts',
    tagline: 'Ready corporate gift packs and presentation boxed sets',
    description: 'A popular Pakistani online store for corporate giveaways and packaged stationery sets. Excellent for ordering finished presentation boxes with notebooks and pens without long manufacturing turnaround times.',
    whatTheyProvide: [
      'Executive Notebook and Pen Gift Sets in luxury matte presentation boxes',
      'Personalized PU leather organizers, diaries, and hardcover journals',
      'Branded metal pens, keychains, and executive cardholder combos',
      'Corporate giveaway bundles and desk accessories'
    ],
    offerings: [
      {
        category: 'Notebook & Pen Sets',
        items: 'Hardcover journal and metal pen in custom foam cutout presentation box',
        priceGuide: 'PKR 1,500 to 3,500 per boxed set',
        notes: 'Available in single units or small batches'
      },
      {
        category: 'Corporate Gifts',
        items: 'Branded diaries, custom gift packs, vacuum flasks, and cardholders',
        priceGuide: 'PKR 800 to 4,000 depending on item',
        notes: 'Direct online catalog purchase'
      }
    ],
    pricingSummary: 'Boxed sets: PKR 1,500 to 3,500 | Gift items: PKR 800 to 4,000',
    location: 'Online store with nationwide delivery',
    turnaround: '3 to 5 working days for standard dispatch',
    minimumOrder: 'Flexible, individual pieces and small batches supported',
    paymentTerms: 'Online payment and Cash on Delivery options',
    highlights: [
      'Pre-packaged gift boxes ready for VIP handovers',
      'No strict bulk minimums on standard retail lines',
      'Direct online catalog with verified product availability'
    ],
    caveats: [
      'Custom logo embossing requires checking lead time with support'
    ]
  },
  {
    id: 'vendor-corporate-gifting',
    name: 'CorporateGifting.pk',
    url: 'https://corporategifting.pk',
    tagline: 'Comprehensive corporate merchandise and custom awards manufacturer',
    description: 'One of the largest corporate gift suppliers in Pakistan, based in Karachi. Offers full-scale custom branding across awards, writing instruments, and executive giveaways.',
    whatTheyProvide: [
      'Custom Acrylic and Crystal Award Shields with precision laser engraving',
      'Executive Metal Twist Pens with laser etched logo and custom tagline',
      'Branded Notebook and Pen matched presentation sets',
      'Customized corporate merchandise, tech accessories, and event packages'
    ],
    offerings: [
      {
        category: 'Honor Shields',
        items: 'Diamond acrylic plaques on gold metal stands, optical crystal trophies, wooden plaques',
        priceGuide: 'PKR 2,500 to 8,000 (Bulk tiers start at 10 units)',
        notes: 'Full personalization with society logo, recipient name, title, and date'
      },
      {
        category: 'Custom Pens',
        items: 'Promotional metal pens (PKR 200 to 500) and Executive twist pens (PKR 800 to 2,500)',
        priceGuide: 'PKR 200 to 2,500 per pen',
        notes: 'Bulk tiers start at 50 to 100 units depending on model'
      },
      {
        category: 'Notebook Sets',
        items: 'Matched leatherette notebook and engraved pen in presentation box',
        priceGuide: 'PKR 2,500 to 4,500 (Custom quote)',
        notes: 'Inquire directly for current combo MOQ'
      }
    ],
    pricingSummary: 'Shields: PKR 2,500 to 8,000 | Pens: PKR 200 to 2,500 | Sets: PKR 2,500+',
    location: 'Karachi headquarters with nationwide corporate fulfillment',
    turnaround: '7 to 10 working days production plus delivery',
    minimumOrder: '10 units for shields; 50 to 100 units for basic pens',
    paymentTerms: 'Standard corporate invoice and bank transfer',
    highlights: [
      'Documented replacement policy for damaged or defective items',
      'Tiered bulk volume discounts',
      'High rated corporate track record across Pakistani institutions'
    ],
    caveats: [
      'Higher minimum order quantities (MOQ) on select promo pen lines'
    ]
  },
  {
    id: 'vendor-aprints',
    name: 'Aprints.pk',
    url: 'https://aprints.pk',
    tagline: 'Digital printing, certificates and individual custom pens',
    description: 'A verified digital printing company based in DHA Lahore. Exceptional for smaller orders because they sell custom logo metal pens individually without bulk minimums and print certificates with nationwide Cash on Delivery.',
    whatTheyProvide: [
      'Custom Printed Certificates of Achievement and Appreciation (10 piece minimum)',
      'Custom Logo Metal Pens sold individually with no minimum order requirement',
      'Branded ceramic mugs, event badges, desk calendars, and marketing collateral'
    ],
    offerings: [
      {
        category: 'Certificates',
        items: 'Heavy cardstock certificates with gold foil or geometric design borders',
        priceGuide: 'PKR 150 to 320 per certificate',
        notes: 'Minimum order exactly 10 certificates; full name and logo variable personalization'
      },
      {
        category: 'Custom Pens',
        items: 'Ten distinct metal pen models with custom logo / event name print',
        priceGuide: 'PKR 120 to 245 per pen',
        notes: 'Sold individually with zero minimum order quantity enforced'
      }
    ],
    pricingSummary: 'Certificates: PKR 150 to 320 | Custom Pens: PKR 120 to 245 per unit',
    location: 'DHA Lahore physical studio with nationwide courier delivery',
    turnaround: '7 to 8 working days after digital artwork approval',
    minimumOrder: '10 units for certificates; 1 unit (no minimum) for custom pens',
    paymentTerms: 'Cash on Delivery (COD) supported nationwide; online payment available',
    highlights: [
      'Directly verified live pricing on website catalog',
      'Zero minimum order constraint on metal pens',
      'Cash on delivery available across all major Pakistani cities'
    ],
    caveats: [
      'Pen barrel printing area fits 2 concise lines of text or logo'
    ]
  },
  {
    id: 'vendor-samad-brothers',
    name: 'Samad Brothers',
    url: 'https://samadbrothers.pk/trophy-manufacturers-in-pakistan/',
    tagline: 'Premier trophy, shield and crystal award manufacturers since 1965',
    description: 'One of the oldest and most respected trophy and shield makers in Pakistan, located in Aabpara Market, Islamabad. Decades of experience producing institutional awards for universities, armed forces, and government ministries.',
    whatTheyProvide: [
      'Heavy diamond-cut crystal awards for Chief Guests and dignitaries',
      'Traditional wooden shields with engraved brass emblems and plates',
      'Acrylic commemorative plaques, medal sets, and customized signboards'
    ],
    offerings: [
      {
        category: 'Chief Guest Shields',
        items: 'Multi-faceted beveled crystal trophies, heavy optic glass awards',
        priceGuide: 'PKR 6,500 to 8,000 (Premium tier)',
        notes: 'Deep optical etching and custom presentation gift box'
      },
      {
        category: 'Standard Shields',
        items: 'Polished walnut / mahogany base with brass shield cutouts and gold foil',
        priceGuide: 'PKR 2,500 to 5,000',
        notes: 'Standard tier for contributors, judges, and society sponsors'
      }
    ],
    pricingSummary: 'Standard Shields: PKR 2,500 to 5,000 | Chief Guest Tier: PKR 6,500 to 8,000',
    location: 'Aabpara Market, Islamabad (Physical factory and showroom)',
    turnaround: '5 to 7 working days',
    minimumOrder: 'Custom order basis; flexible on single or small batch VIP pieces',
    paymentTerms: 'Advance bank transfer or direct showroom pickup',
    highlights: [
      'Institutional legacy spanning over 60 years in Pakistan',
      'Physical showroom and manufacturing unit in Islamabad',
      'Expertise in high grade heavy crystal cutting'
    ],
    caveats: [
      'No automated online cart checkout; requires phone or WhatsApp coordination'
    ]
  },
  {
    id: 'vendor-glorious-gifts',
    name: 'Glorious Gifts',
    url: 'https://www.gloriousgifts.pk/collections/deal',
    tagline: 'Office & home decor brand with select gift combos and desk items',
    description: 'Branded as Pakistan office and home decoration brand specializing in desk name plates, Islamic wall frames, neon signage, and decor. They also offer select customized combo products such as metal pen + smart temperature flask sets, notebook + pen combos, and engraved keychains. For bulk society orders, confirm fulfillment capacity and lead times directly before ordering.',
    whatTheyProvide: [
      'Curated Gift Combos (Metal pen, smart temperature bottle, notebook, and keychain sets)',
      'Custom laser engraved smart temperature vacuum flasks',
      'Executive desk name plates, wooden frames, and desk decor mementos',
      'Engraved metal pens and personalized accessories'
    ],
    offerings: [
      {
        category: 'Curated Deals & Combos',
        items: 'Multi-piece gift sets (Smart Flask + Leather Diary + Metal Pen in presentation box)',
        priceGuide: 'PKR 1,800 to 3,800 per bundle deal',
        notes: 'Verify batch packaging and stock with sales team before placing large orders'
      },
      {
        category: 'Desk & Promotional Items',
        items: 'Laser engraved thermal flasks, keychains, and desk name plates',
        priceGuide: 'PKR 700 to 1,800 per item',
        notes: 'Direct WhatsApp coordination for layout proofing'
      }
    ],
    pricingSummary: 'Deal Bundles: PKR 1,800 to 3,800 | Flasks & Desk Items: PKR 700 to 1,800',
    location: 'Nationwide dispatch with active online store',
    turnaround: '4 to 6 working days',
    minimumOrder: 'Low minimums on featured deal packages',
    paymentTerms: 'Online payment and Cash on Delivery',
    highlights: [
      'Dedicated deals collection offering bundled savings',
      'Smart temperature sensor flasks popular for modern events',
      'Pre-assembled gift boxes save time for society executives'
    ],
    caveats: [
      'Catalog is primarily focused on office and home decor; verify bulk society packaging capacity and current stock with sales team prior to ordering.',
      'Stock on specific deal sets changes frequently; re-confirm active inventory.'
    ]
  },
  {
    id: 'vendor-design-your-own',
    name: 'Design Your Own (DYO)',
    url: 'https://designyourown.pk/',
    tagline: 'Interactive on-demand custom merchandise, apparel and branded swag',
    description: 'Pakistan on-demand customized apparel and merchandise platform with an interactive online design previewer. Ideal for society executive hoodies, volunteer team shirts, custom mugs, and reusable steel bottles.',
    whatTheyProvide: [
      'Custom Society Hoodies, sweatshirts, and embroidered polo shirts',
      'Crew T-shirts for event management and student volunteers',
      'Custom printed ceramic mugs, travel tumblers, and metal water bottles',
      'Branded canvas tote bags, caps, and custom souvenir stickers'
    ],
    offerings: [
      {
        category: 'Custom Event Apparel',
        items: 'Fleece hoodies, polo shirts, and 100% cotton crew t-shirts with screen or DTF print',
        priceGuide: 'T-shirts: PKR 800 to 1,400 | Hoodies: PKR 2,200 to 3,200',
        notes: 'Bulk order discounts applied on 20+ pieces'
      },
      {
        category: 'Custom Drinkware & Accessories',
        items: 'Personalized ceramic coffee mugs and matte stainless steel water bottles',
        priceGuide: 'Mugs: PKR 450 to 750 | Metal Bottles: PKR 1,200 to 1,800',
        notes: 'Full color logo printing with online preview'
      }
    ],
    pricingSummary: 'T-shirts: PKR 800 to 1,400 | Hoodies: PKR 2,200 to 3,200 | Mugs: PKR 450 to 750',
    location: 'Nationwide fulfillment with responsive online platform',
    turnaround: '5 to 7 working days',
    minimumOrder: '1 piece minimum (single unit ordering supported); bulk pricing available',
    paymentTerms: 'Bank transfer, debit/credit cards, and COD',
    highlights: [
      'Live online mockup preview before submitting order',
      'No strict minimum quantity constraint for test samples',
      'Wide apparel sizing range suitable for university teams'
    ],
    caveats: [
      'Detailed embroidery on hoodies requires slight extra lead time'
    ]
  },
  {
    id: 'vendor-safaprinters',
    name: 'Safa Printers',
    url: 'https://www.safaprinters.com/product/custom-shields/',
    tagline: 'Custom wooden, brass and crystal honor shields specialists',
    description: 'A commercial printing and awards specialist in Pakistan known for producing custom fabricated wooden honor shields, brass engraved plaques, and commemorative trophies for institutions, sports events, and corporate milestones.',
    whatTheyProvide: [
      'Custom wooden award shields with brass cutout logos and golden plate etching',
      'Optical crystal and beveled acrylic honor trophies',
      'Executive desk nameplates, commemorative plaques, and customized mementos'
    ],
    offerings: [
      {
        category: 'Custom Shields',
        items: 'Traditional hardwood shields with customized metal plates and velvet presentation boxes',
        priceGuide: 'PKR 2,000 to 7,500 per shield',
        notes: 'Available in standard, medium, and Chief Guest large dimensions'
      },
      {
        category: 'Desk Plaques',
        items: 'Engraved brass on polished wooden stands and acrylic desk blocks',
        priceGuide: 'PKR 1,500 to 4,000',
        notes: 'Suitable for speaker and judge appreciation'
      }
    ],
    pricingSummary: 'Honor Shields: PKR 2,000 to 7,500 | Plaques: PKR 1,500 to 4,000',
    location: 'Lahore and nationwide delivery',
    turnaround: '5 to 8 working days',
    minimumOrder: 'Custom quote per batch; small quantities welcomed',
    paymentTerms: 'Advance deposit and balance on completion',
    highlights: [
      'Specialized dedicated shield product catalog',
      'Classic institutional look with wood and brass accents',
      'Custom sizing tailored to society budget tiers'
    ],
    caveats: [
      'Digital proof confirmation required for brass layout before machining'
    ]
  },
  {
    id: 'vendor-helloprint',
    name: 'HelloPrint.pk',
    url: 'https://helloprint.pk/',
    tagline: 'Fast turnaround digital printing, certificates and event passes',
    description: 'A fast and agile online printing service based in Gulberg, Lahore. Provides student societies, conferences, and businesses with professional certificates, attendee badges, and promotional stationery.',
    whatTheyProvide: [
      'Custom Event Certificates on matte or linen texture cardstock',
      'Participant PVC ID passes, branded lanyards, and visitor badges',
      'Event marketing collateral (roll-up standees, flyers, program booklets, and folders)',
      'Custom printed notebooks and promotional stickers'
    ],
    offerings: [
      {
        category: 'Certificates & Credentials',
        items: '300gsm card certificates with optional gold foil stamping and protective sleeves',
        priceGuide: 'PKR 120 to 280 per certificate',
        notes: 'Fast digital printing with variable recipient names'
      },
      {
        category: 'Event Passes & Lanyards',
        items: 'Full color satin ribbon lanyards with metal clip + PVC access pass cards',
        priceGuide: 'PKR 100 to 220 per complete lanyard set',
        notes: 'Catalog listings show 100 piece minimum on custom lanyards; confirm small runs with sales'
      }
    ],
    pricingSummary: 'Certificates: PKR 120 to 280 | Lanyards & Passes: PKR 100 to 220',
    location: 'Gulberg, Lahore headquarters with nationwide delivery',
    turnaround: '3 to 5 working days',
    minimumOrder: '100 pcs for custom woven/sublimation lanyards; 10 to 25 pcs for printed certificates and notebooks (confirm batch size with sales)',
    paymentTerms: 'Bank deposit and Cash on Delivery',
    highlights: [
      'Quick turnaround times for urgent event deadlines',
      'Complete conference suite (certificates + lanyards + booklets)',
      'Clean modern digital print output'
    ],
    caveats: [
      'Lanyard listings show a 100 piece minimum on specific lines; confirm batch size before relying on small quantities.',
      'Rush delivery incurs additional expedited courier fees.'
    ]
  },
  {
    id: 'vendor-click2print',
    name: 'Click2Print',
    url: 'https://www.click2print.pk/Certificate-Printing.html',
    tagline: 'Online printing hub for certificates, framed awards and event collateral',
    description: 'A well-known Lahore online printing service with established templates for speaker certificates, volunteer credentials, and framed graduation or corporate certificates.',
    whatTheyProvide: [
      'Event Certificates with optional matte black desk display frames',
      'Roll-up standees, event backdrops, and promotional banners',
      'Conference folders, participant certificates, and attendee lanyards'
    ],
    offerings: [
      {
        category: 'Certificates with Frames',
        items: '300gsm certificate mounted inside a sleek glass desk photo frame',
        priceGuide: 'PKR 550 to 950 (Certificate + Frame included)',
        notes: 'Pre-assembled framed awards ready for stage handover'
      },
      {
        category: 'Unframed Certificates',
        items: 'Standard card certificates for volunteers and contributors',
        priceGuide: 'PKR 150 to 300 per unit',
        notes: 'Various template layouts for speakers and sponsors'
      }
    ],
    pricingSummary: 'Unframed Certificates: PKR 150 to 300 | Framed: PKR 550 to 950',
    location: 'Lahore based with nationwide shipping',
    turnaround: '4 to 7 working days',
    minimumOrder: 'Flexible on certificate print runs',
    paymentTerms: 'Online payment and courier delivery',
    highlights: [
      'Option to order pre-framed certificates in one checkout',
      'Over 1,000 public reviews across business directories',
      'Dedicated templates for speakers, sponsors, and volunteers'
    ],
    caveats: [
      'Order a small test batch to confirm frame glass safety during shipping'
    ]
  },
  {
    id: 'vendor-bloom-and-beyond',
    name: 'Bloom & Beyond',
    url: 'https://bloomnbeyond.pk/blog/flower-bouquet-prices-lahore-2026',
    tagline: 'Premium boutique floral service with guaranteed same-day delivery',
    description: 'A top rated Lahore florist offering fresh, hand-tied presentation bouquets for Chief Guests, dignitary receptions, and stage welcoming ceremonies.',
    whatTheyProvide: [
      'Fresh flower bouquets with imported roses, lilies, and gypsophila',
      'Chief Guest presentation floral arrangements with customized greeting cards',
      'Stage welcoming flowers, corsages, and ceremony bouquets'
    ],
    offerings: [
      {
        category: 'VIP Presentation Bouquet',
        items: 'Handcrafted floral arrangement in kraft wrapping with silk ribbon and greeting card',
        priceGuide: 'PKR 2,000 to 4,500 (Working standard: PKR 2,000 to 2,500)',
        notes: 'Same day fresh assembly before stage ceremony'
      }
    ],
    pricingSummary: 'Fresh Bouquets: PKR 1,300 to 7,500 (Working standard: PKR 2,000 to 2,500)',
    location: 'Lahore (Covering 25+ city areas including campuses)',
    turnaround: 'Same day delivery for WhatsApp orders placed before 2:00 PM',
    minimumOrder: '1 bouquet (Single unit orders welcomed)',
    paymentTerms: 'Online bank transfer, JazzCash, EasyPaisa, or COD',
    highlights: [
      'High satisfaction score backed by verified customer reviews',
      'Same-day delivery across Lahore for fresh day-of-event handover',
      'Direct WhatsApp coordination for photo proof before dispatch'
    ],
    caveats: [
      'Order should be confirmed 24 hours prior to guarantee specific imported flower colors'
    ]
  }
];

export const ORDERING_CHECKLIST = [
  {
    id: 'check-top-vendors',
    text: 'Priority Spend Verification: Perform a direct WhatsApp or phone confirmation with the largest line item suppliers (Samad Brothers for shields and CorporateGifting.pk for bulk awards) to lock in exact production turnaround and current material rates.'
  },
  {
    id: 'check-shield-count',
    text: 'Shield Count Verification: Confirm exact shield recipient list — 46 normal shields (Rs. 3,000 each = Rs. 135,000), 6 guest speaker shields (Rs. 5,000 each = Rs. 30,000), 1 chief guest shield (Rs. 5,000), and 1 startup winner shield (Rs. 3,000) = 54 shields total.'
  },
  {
    id: 'check-moq-lanyards',
    text: 'MOQ and Batch Rules: Confirm product specific minimums prior to finalizing order quantities (for example, HelloPrint requires a 100 piece minimum on standard custom lanyard lines, while Aprints offers 1 piece MOQ on pens).'
  },
  {
    id: 'check-jackets',
    text: 'Jacket Size Collection: Collect all 30 society members\' sizes before ordering event jackets. Budget is Rs. 2,500/jacket = Rs. 75,000 total. Use DYO or similar for bulk order discounts on 20+ pieces.'
  },
  {
    id: 'check-flex-dimensions',
    text: 'Flex & Standee Dimensions: Confirm final artwork sizes — IBM Wall (20×30ft), Chemical Seminar Hall (18×5ft), Transport Hall (16×7ft). 25 standees: 7 startup (2×4ft frames @ Rs. 960), 8 vendor (2.5×5ft), 1 Platinum (2.5×5ft), 1 all-sponsors (2.5×5ft), 8 event (2.5×5ft).'
  },
  {
    id: 'check-proof',
    text: 'Digital Artwork Proofing: Require and approve a high resolution digital mock-up for spelling, society logo sharpness, and date formatting before authorizing bulk engraving or card printing.'
  },
  {
    id: 'check-payment',
    text: 'Payment Risk Mitigation: Avoid 100% advance payments where possible. Use vendors with Cash on Delivery (like Aprints.pk) or structured advance deposits with balance upon dispatch.'
  },
  {
    id: 'check-lead-times',
    text: 'Production and Buffer Schedule: Standard manufacturing takes 5 to 8 working days. Schedule a 2 to 3 day buffer before the Parallax event to account for courier transit to campus.'
  },
  {
    id: 'check-sponsorship',
    text: 'Sponsorship Income Tracking: Total projected sponsorship income = PKR 769,000 (Silver 5×45k=225k + Gold 1×60k + Platinum 1×85k + Vendors 8×30k=240k + Startups 7×10k=70k + Student Stalls 7×2k=14k + VIPs 15×5k=75k). Total 21-item expense budget = PKR 532,827 (leaving a projected net surplus of +PKR 236,173).'
  }
];

