export interface Supplier {
  id: string;
  name: string;
  url: string;
  sells: string;
  why: string; // one line explaining its position in the ranking
  status: 'checked' | 'unchecked'; // 'unchecked' = the site could not be read
  prices: { item: string; price: string }[];
  location?: string;
  turnaround?: string;
  minimumOrder?: string;
  payment?: string;
  note?: string;
}

export interface ParticipantGroup {
  group: string;
  count: string;
  incomeIds?: string[]; // if set, the count comes from these income rows in data/budget.json
  category: 'Guests' | 'Sponsors' | 'Stalls' | 'Winners' | 'Management' | 'Collaborators';
}

// ────────────────────────────────────────────────────────────
// PARTICIPANTS & GUEST LIST
// ────────────────────────────────────────────────────────────
export const PARTICIPANT_GROUPS: ParticipantGroup[] = [
  { group: 'Chief Guest', count: '1', category: 'Guests' },
  { group: 'VIPs', count: '', incomeIds: ['vip', 'vip-35'], category: 'Guests' },
  { group: 'Judges & Guest Speakers (dual role)', count: '3', category: 'Guests' },
  { group: 'Bootcamp Mentors', count: '5', category: 'Guests' },
  { group: 'Student Stalls', count: '', incomeIds: ['student-uet-1', 'student-uet-2', 'student-out-1', 'student-out-2'], category: 'Stalls' },
  { group: 'Vendors', count: '', incomeIds: ['vendor', 'vendor-20'], category: 'Stalls' },
  { group: 'Platinum Sponsors', count: '', incomeIds: ['platinum'], category: 'Sponsors' },
  { group: 'Gold Sponsors', count: '', incomeIds: ['gold'], category: 'Sponsors' },
  { group: 'Silver Sponsors', count: '', incomeIds: ['silver'], category: 'Sponsors' },
  { group: 'Hack The Box Pakistan Team', count: '2', category: 'Collaborators' },
  { group: 'Media Partners', count: '5', category: 'Collaborators' },
  { group: 'Community Partners', count: '5', category: 'Collaborators' },
  { group: 'Collaborators (incl. Debating Society)', count: '2', category: 'Collaborators' },
  { group: 'Best / Lead Ambassador', count: '1', category: 'Winners' },
  { group: 'Bootcamp Student Winners', count: '3', category: 'Winners' },
  { group: 'Discussion Module Winners', count: '3', category: 'Winners' },
  { group: 'CTF Winner & Runner-up', count: '2 places', category: 'Winners' },
  { group: 'Hackathon Winner & Runner-up', count: '2 places', category: 'Winners' },
  { group: 'Cypher Hunt Winning Team', count: '1 team', category: 'Winners' },
  { group: 'Mini Games Participants / Winners', count: 'Variable', category: 'Winners' },
  { group: 'Bootcamp Management Members', count: '6', category: 'Management' },
  { group: 'Faculty Members (patrons, advisors, facilitators)', count: '20', category: 'Management' },
  { group: 'Key Contributors (20 leads, 13 core body, 6 BoGs, 2 spare)', count: '41', category: 'Management' },
  { group: 'Society Co-Leads (6 get shields, 29 get certificates)', count: '35', category: 'Management' },
  { group: 'Volunteers', count: '5', category: 'Management' },
];

// ────────────────────────────────────────────────────────────
// SPONSORSHIP TIERS (from Sponsorship & Community Outreach Head)
// ────────────────────────────────────────────────────────────
// What each package includes. Prices and quantities live in data/budget.json.
export const SPONSOR_PERKS: { name: string; perks: string[] }[] = [
  { name: 'Platinum', perks: ['Title sponsor branding on all material', 'Premium standee', 'Stage presence slot', 'Full social media campaign', 'Dedicated seating section', 'Premium shield', 'Brochure back cover'] },
  { name: 'Gold', perks: ['Premium logo placement', 'Dedicated standee', 'Stage mention', 'Social media campaign', 'VIP seating', 'Shield of appreciation'] },
  { name: 'Silver', perks: ['Logo on main flex', 'Standee at venue', 'Social media campaign', 'Shield of appreciation', 'VIP seating'] },
  { name: 'Vendor', perks: ['Vendor stall', 'Logo on standee', 'Social media promotion', 'Certificate'] },
  { name: 'VIP', perks: ['VIP access pass', 'Name in event program', 'Social media mention'] },
  { name: 'Student Stall', perks: ['Student stall space', 'E-certificate of participation'] }
];

export const SUPPLIERS_CHECKED_ON = '28 November 2026';

// Listed from most to least trustworthy. The order is a judgement from what each website
// publishes about itself (years in business, address, prices, delivery times, payment terms).
export const SUPPLIERS: Supplier[] = [
  {
    id: 'samad-brothers',
    name: 'Samad Brothers',
    url: 'https://samadbrothers.pk/trophy-manufacturers-in-pakistan/',
    sells: 'Awards and trophies',
    why: 'In business since 1965, with a display centre address. No prices published.',
    status: 'checked',
    prices: [],
    location: 'Aabpara Market, Islamabad'
  },
  {
    id: 'aprints',
    name: 'Aprints.pk',
    url: 'https://aprints.pk',
    sells: 'Custom printed pens',
    why: 'Operating since 2020. Publishes its address, prices and times, and offers cash on delivery.',
    status: 'checked',
    prices: [{ item: 'Custom metal pens', price: 'PKR 120 to 245 each' }],
    location: 'DHA Phase 1, Lahore',
    turnaround: '7 to 8 working days to dispatch after final approval',
    payment: 'Cash on delivery nationwide',
    note: 'Hard boxes need 15 to 20 working days.'
  },
  {
    id: 'corporate-gifting',
    name: 'CorporateGifting.pk',
    url: 'https://corporategifting.pk',
    sells: 'Shields, pens and corporate gifts',
    why: 'Operating since 2022. Publishes an office address, prices and times.',
    status: 'checked',
    prices: [
      { item: 'Shields and awards', price: 'PKR 2,500 to 10,000 each' },
      { item: 'Pens and keychains', price: 'PKR 150 to 800' }
    ],
    location: 'Tariq Road, Karachi',
    turnaround: '7 to 14 business days from order confirmation',
    minimumOrder: 'Premium pens: plan on 50 to 100. Shields: 10 to 25'
  },
  {
    id: 'safaprinters',
    name: 'Safa Printers',
    url: 'https://www.safaprinters.com/product/custom-shields/',
    sells: 'Custom shields',
    why: 'Publishes its address, prices and times, but asks for payment when you order.',
    status: 'checked',
    prices: [{ item: 'Custom shields', price: 'PKR 1,800 to 3,500' }],
    location: 'Royal Park Printing Market, Lahore',
    turnaround: '6 to 8 business days after final approval',
    payment: 'Through their website when ordering'
  },
  {
    id: 'bloom-and-beyond',
    name: 'Bloom & Beyond',
    url: 'https://bloomnbeyond.pk/blog/flower-bouquet-prices-lahore-2026',
    sells: 'Fresh flower bouquets',
    why: 'Publishes prices and delivery terms. No street address found.',
    status: 'checked',
    prices: [
      { item: 'Bouquets (many fresh ones are PKR 2,000 to 3,500)', price: 'PKR 1,200 to 8,000' },
      { item: 'Lahore delivery', price: 'from PKR 500' }
    ],
    location: 'Lahore',
    turnaround: 'Same day. Order before 2 PM to be safe',
    payment: 'Bank transfer, JazzCash or EasyPaisa'
  },
  {
    id: 'click2print',
    name: 'Click2Print',
    url: 'https://www.click2print.pk/Certificate-Printing.html',
    sells: 'Certificate printing',
    why: 'Publishes an address, but no prices or delivery times.',
    status: 'checked',
    prices: [],
    location: 'Garden Town, Lahore'
  },
  {
    id: 'design-your-own',
    name: 'Design Your Own',
    url: 'https://designyourown.pk/',
    sells: 'Personalised gifts and merchandise',
    why: 'Publishes delivery times. No prices or address seen on its home page.',
    status: 'checked',
    prices: [],
    turnaround: '3 to 7 working days to print after proof approval, then 3 to 7 with the courier',
    payment: 'Cash on delivery or bank transfer'
  },
  {
    id: 'toobas',
    name: 'Toobas.pk',
    url: 'https://www.toobas.pk/collections/corporate-gifts',
    sells: 'Corporate gift sets',
    why: 'Ranked low because its website could not be checked.',
    status: 'unchecked',
    prices: []
  },
  {
    id: 'glorious-gifts',
    name: 'Glorious Gifts',
    url: 'https://www.gloriousgifts.pk/collections/deal',
    sells: 'Gift bundles',
    why: 'Ranked low because its website could not be checked.',
    status: 'unchecked',
    prices: []
  }
];

export const ORDERING_CHECKLIST: { id: string; title: string; text: string; highlight?: boolean }[] = [
  {
    id: 'check-platinum-standee',
    highlight: true,
    title: 'Hold the Platinum standee',
    text: 'One Platinum sponsor standee is budgeted, but no Platinum sponsor is confirmed. Do not print it until one is.'
  },
  {
    id: 'check-recipients',
    title: 'Confirm recipient lists',
    text: 'Get the final names for shields and certificates before ordering, so nothing is engraved or printed twice.'
  },
  {
    id: 'check-quotes',
    title: 'Get final quotes for the big items',
    text: 'Call or WhatsApp suppliers for the largest costs (shields, VIP gift bundles, and stall tables and chairs) to confirm price and delivery time before paying.'
  },
  {
    id: 'check-badges',
    title: 'Confirm badge price and design',
    text: 'Badges replace event jackets. 120 are budgeted at Rs. 150 each, though about 60 may be enough: confirm the price and approve the design before ordering.'
  },
  {
    id: 'check-sizes',
    title: 'Confirm flex and standee sizes',
    text: 'Check final artwork sizes with the designer: IBM Wall 20×30ft and Chemical Seminar Hall 18×5ft (our printing partner, ECS, to provide), plus 21 standees (7 vendor, 1 Platinum, 1 Gold, 4 Silver, 8 promotional). Confirm whether ECS prints the standee flexes.'
  },
  {
    id: 'check-proof',
    title: 'Approve a proof first',
    text: 'Ask for a digital preview and check spelling, logo quality and dates before anything is engraved or printed.'
  },
  {
    id: 'check-moq',
    title: 'Check minimum order sizes',
    text: 'We need 15 pens for the VIP gift bundles. Some suppliers only sell larger batches: plan on 50 to 100 for premium pens at CorporateGifting.pk.'
  },
  {
    id: 'check-payment',
    title: 'Avoid paying 100% upfront',
    text: 'Prefer cash on delivery, or a deposit with the rest paid on delivery.'
  },
  {
    id: 'check-timing',
    title: 'Order about 4 weeks ahead',
    text: 'Suppliers we checked quote up to about 14 business days from order to delivery, and Aprints.pk says custom hard boxes take 15 to 20 working days.'
  }
];
