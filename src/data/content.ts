/* =============================================================================
 *  CODENAME MONOPOLY: SITE CONTENT & SETTINGS
 *  -----------------------------------------------------------------------------
 *  This is the ONE file to edit for text, prices, contact details, SEO, GA4,
 *  and the Google Sheets lead form. You never need to touch layout code.
 *
 *  Tips:
 *   • Keep the quotes ' ' around text. If your text contains an apostrophe,
 *     write it as \' (e.g. 'Vashi\'s') or use the typographic ’ (Vashi’s).
 *   • Every list item ends with a comma.
 *   • Images live in /public/images/. Reference them as '/images/your-file.webp'.
 *   • After editing, commit + push to GitHub; Cloudflare Pages rebuilds in about a minute.
 *  ========================================================================== */

// ─────────────────────────────────────────────────────────────────────────────
// 1. SITE / DOMAIN (swap example.com for your real domain, here AND in
//    public/robots.txt + public/sitemap.xml)
// ─────────────────────────────────────────────────────────────────────────────
export const site = {
  url: 'https://example.com', // ← your live domain, no trailing slash
  name: 'Codename Monopoly',
  shortName: 'Monopoly',
  locale: 'en_IN',
  language: 'en-IN',
  themeColor: '#14110f',
};

// Project logo (official artwork, as crisp SVG). Replace the files in
// public/images/brand/ to change it. logoOnDark = version with cream "POLY".
export const brand = {
  logo: '/images/brand/monopoly-logo.svg', // gold + dark, for light backgrounds
  logoOnDark: '/images/brand/monopoly-logo-light.svg', // gold + cream, used on this dark site
  alt: 'Codename Monopoly',
  width: 3850, // intrinsic ratio of the SVG (keeps layout stable while loading)
  height: 830,
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. GOOGLE ANALYTICS 4 + GOOGLE ADS
//    ga4Id: replace G-XXXXXXXXXX once (or set PUBLIC_GA4_ID in Cloudflare env vars).
//           While it is still G-XXXXXXXXXX, GA4 is not loaded.
//    googleAdsId: your Google Ads tag ID (AW-…). '' turns the Ads tag off.
//    googleAdsLeadLabel: the conversion label from Google Ads → Goals → Conversions →
//           your "Submit lead form" action → Tag setup → "send_to: AW-…/THIS_PART".
//           When set, every successful enquiry is counted as a Google Ads conversion.
//    googleTagManagerId: your Tag Manager container (GTM-…). '' turns it off. Site events
//           (generate_lead, enquiry_open, whatsapp_click, call_click, …) are pushed to
//           the dataLayer, so they can be used as Custom Event triggers in GTM.
//    clarityId: Microsoft Clarity project ID (heatmaps & session recordings). '' turns it off.
//    All tags respect the cookie banner (Consent Mode; Clarity runs cookieless if declined).
// ─────────────────────────────────────────────────────────────────────────────
export const analytics = {
  ga4Id: (import.meta.env.PUBLIC_GA4_ID as string | undefined) || 'G-XXXXXXXXXX',
  googleAdsId: '', // Google Ads now runs through Google Tag Manager (AW-18348256463). Set it here again only if you remove it from GTM.
  googleAdsLeadLabel: 'CJvcCIv26d8cEM_ZkK1E', // used only when googleAdsId is set; in GTM, fire this label on the generate_lead event
  googleTagManagerId: 'GTM-MPJCKN9J',
  clarityId: '101nsm873dq',
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. LEAD FORM → GOOGLE SHEETS
//    Paste your Google Apps Script "Web app" URL here (see README, step 3).
//    (Or set PUBLIC_LEADS_ENDPOINT in Cloudflare Pages env vars.)
// ─────────────────────────────────────────────────────────────────────────────
export const leads = {
  endpoint:
    (import.meta.env.PUBLIC_LEADS_ENDPOINT as string | undefined) ||
    'https://script.google.com/macros/s/AKfycbzzv2VjIhz0bGF1aMgRflXUwFzFhiifwI6X20jzfMBiWyDdAA30stm0NVwSbUHSU09i/exec',
  // Where visitors go after a successful submit (good for GA4 conversion tracking)
  thankYouPath: '/thank-you/',
  // Auto-open the enquiry pop-up after N seconds (0 = never)
  popupDelaySeconds: 20,
  // Options for the "I'm interested in" dropdown
  interestOptions: ['Office Space', 'Retail Shop', 'Investment / Pre-leased', 'Site Visit'],
  // Options for the budget dropdown (leave [] to hide the field)
  budgetOptions: ['Under ₹1.5 Cr', '₹1.5 Cr – ₹2.5 Cr', '₹2.5 Cr – ₹4 Cr', 'Above ₹4 Cr'],
  consentText:
    'I authorise the project team and its representatives to contact me via call, SMS, WhatsApp or email. This overrides any DND/NDNC registration.',
  successMessage: 'Thank you! Our team will call you shortly.',
  errorMessage: 'Something went wrong. Please call or WhatsApp us instead.',
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. CONTACT DETAILS (phone, WhatsApp, email, address)
// ─────────────────────────────────────────────────────────────────────────────
export const contact = {
  phoneDisplay: '+91 96199 11362', // shown on the page
  phoneLink: '+919619911362', // used in tel: links (country code, no spaces)
  whatsappNumber: '919619911362', // country code + number, digits only
  whatsappMessage: 'Hi, I am interested in Codename Monopoly, Vashi. Please share details.',
  email: 'sales@example.com',
  salesOffice: '23, 32, 33, Plot No. 22, Next to Abbott Hotel, Sector 2, Vashi, Navi Mumbai, Maharashtra – 400703',
  siteAddress: 'Level 23 Sales Lounge, Sector 2, Vashi, Navi Mumbai, Maharashtra – 400703',
  addressParts: {
    street: '23, 32, 33, Plot No. 22, Next to Abbott Hotel, Sector 2',
    locality: 'Vashi, Navi Mumbai',
    region: 'Maharashtra',
    postalCode: '400703',
    country: 'IN',
  },
  geo: { latitude: 19.0745, longitude: 72.9978 }, // approximate; fine-tune from Google Maps
  hours: 'Mon – Sun, 10:00 AM – 7:00 PM',
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. WEBSITE OPERATOR (who runs this site: used in footer + legal pages)
// ─────────────────────────────────────────────────────────────────────────────
export const operator = {
  name: 'Brillsworth Realty Pvt. Ltd.',
  role: 'Authorized Strategic Partner',
  agentReraNo: 'A041332401222', // MahaRERA agent registration no. ('' to hide)
  email: 'privacy@example.com',
  // Shown in the disclaimer. Set to '' to hide.
  notOfficialNote:
    'This website is managed by Brillsworth Realty Pvt. Ltd., Authorized Strategic Partner (MahaRERA No. A041332401222), and is not the official website of the developer. It is for information purposes only.',
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. SEO: page titles, descriptions, social share image
// ─────────────────────────────────────────────────────────────────────────────
export const seo = {
  home: {
    title: 'Codename Monopoly Vashi | Grade-A Commercial Offices & Shops, Sector 2',
    description:
      'Codename Monopoly by Akshar & Bhagwati: Vashi’s Grade-A commercial landmark opposite Vashi Bus Depot. B+G+23 tower with offices, retail, multiplex & rooftop amenities. Get cost sheet & floor plans.',
    keywords:
      'Codename Monopoly, Monopoly Vashi, commercial property Vashi, office space Navi Mumbai, shops in Vashi, Akshar Bhagwati, Grade A office Vashi Sector 2',
  },
  ogImage: '/images/og-image.jpg', // 1200 × 630
  ogImageAlt: 'Artist’s impression of Codename Monopoly commercial tower in Vashi',
  twitterHandle: '', // e.g. '@yourhandle' ('' to omit)
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. NAVIGATION (labels + section ids on the home page)
// ─────────────────────────────────────────────────────────────────────────────
export const nav = [
  { label: 'Highlights', href: '/#highlights' },
  { label: 'Amenities', href: '/#amenities' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Plans', href: '/#plans' },
  { label: 'Price', href: '/#cost-sheet' },
  { label: 'Location', href: '/#location' },
  { label: 'Developer', href: '/#developer' },
];

// ─────────────────────────────────────────────────────────────────────────────
// 8. BANNER (hero)
// ─────────────────────────────────────────────────────────────────────────────
export const hero = {
  // The banner shows the project logo (see `brand` above) as the page's main heading.
  location: 'Sector 2, Vashi, Navi Mumbai',
  tagline: 'Vashi’s only Grade-A commercial investment choice',
  subline: 'The build is complete. The details begin soon. Now in fit-out & finishing phase.',
  badges: ['B2 + B1 + G + 23 Storeys', 'Opp. Vashi Bus Depot', '12 High-Speed Elevators'],
  priceTeaser: 'Offices & Shops | Price on Request', // e.g. 'Offices from ₹1.75 Cr*'
  ctaPrimary: 'Get Cost Sheet',
  ctaSecondary: 'Download Floor Plans',
  image: '/images/hero-1920.webp',
  imageSmall: '/images/hero-960.webp',
  imageAlt: 'Artist’s impression of Codename Monopoly: a glass-and-fin façade commercial tower in Vashi at dusk',
  formTitle: 'Enquire Now',
  formSubtitle: 'Get the latest price, offers & floor plans',
};

// ─────────────────────────────────────────────────────────────────────────────
// 9. PROJECT HIGHLIGHTS + SHORT WRITE-UP
// ─────────────────────────────────────────────────────────────────────────────
export const highlights = {
  heading: 'The Structure Stands. The Transformation Begins Soon.',
  intro: [
    'Codename Monopoly is Vashi’s most celebrated commercial landmark, rising at the heart of Sector 2, opposite Vashi Bus Depot and minutes from highways, railway stations, business hubs and the upcoming Navi Mumbai International Airport.',
    'The core is built and structural completion is achieved. Internal and external finishing is now in progress, the stage where raw structure becomes refined workspace. Smartly zoned, intuitively planned and built for productivity without pressure.',
  ],
  stats: [
    { value: '23', label: 'Storeys above ground' },
    { value: '12', label: 'High-speed elevators' },
    { value: '3', label: 'Multiplex screens' },
    { value: '447', label: 'Robotic car parks*' },
  ],
  items: [
    { icon: 'building', title: 'Commercial Landmark', text: '2 Basements + Ground + 23 floors' },
    { icon: 'users', title: 'Built for Business', text: 'Offices for SMEs, growing professional firms, start-ups and IT/ITES' },
    { icon: 'shield', title: 'Multi-layered Security', text: 'Well-planned security systems with controlled access' },
    { icon: 'door', title: 'Grand Entrance Lobby', text: 'Announcing your arrival every day' },
    { icon: 'glass', title: 'Glittering Glass Façade', text: 'A striking landmark elevation on a 33.5 m wide road' },
    { icon: 'lift', title: '12 High-speed Elevators', text: 'Seamless mobility matched to the pace of business' },
    { icon: 'car', title: 'Multi-level Dedicated Parking', text: 'Including robotic car parking on levels 4, 5 & 6' },
    { icon: 'film', title: '3 Multiplex Screens', text: 'On the 2nd, 3rd and 4th floors' },
    { icon: 'chat', title: '3 Conference Rooms', text: 'Plus meeting lounges for clients and teams' },
    { icon: 'leaf', title: 'Podium at 6th Floor', text: 'Recreational amenities with landscaped lawns' },
    { icon: 'layout', title: 'Free-flowing Layouts', text: 'Uninterrupted, Vastu-compliant offices' },
    { icon: 'restroom', title: 'Private Restroom', text: 'In every office, for comfort and prestige' },
    { icon: 'wind', title: 'Cross-ventilation', text: 'Complete cross-ventilation in common areas' },
    { icon: 'corridor', title: 'Spacious Corridors', text: 'Well-designed for brisk movement' },
  ],
  footnote: '*As per approved layout: robotic car parking on levels 4, 5 & 6 (149 × 3).',
};

// ─────────────────────────────────────────────────────────────────────────────
// 10. AMENITIES
// ─────────────────────────────────────────────────────────────────────────────
export const amenities = {
  heading: 'Beyond the Basics. Above the Game.',
  intro:
    'Curated indulgences, rooftop escapes, and everyday luxuries, because at Codename Monopoly, you don’t just win, you own it all.',
  items: [
    { title: 'Fully Equipped Gymnasium', image: '/images/amenities/gym.webp', note: 'Representative image' },
    { title: 'Recreational Zone', image: '/images/amenities/recreation.webp', note: 'Representative image' },
    { title: 'Open-Air Restaurant', image: '/images/amenities/restaurant.webp', note: 'Representative image' },
    { title: 'Open-Air Seating', image: '/images/amenities/seating.webp', note: 'Representative image' },
    { title: 'Thinking Pods', image: '/images/amenities/pods.webp', note: 'Representative image' },
    { title: 'Lush Green Garden Sit-out Zones', image: '/images/amenities/garden.webp', note: 'Representative image' },
    { title: 'Culinary Corner', image: '/images/amenities/culinary.webp', note: 'Representative image' },
    { title: 'Multipurpose Room', image: '/images/amenities/multipurpose.webp', note: 'Representative image' },
    { title: 'Yoga & Aerobics Corner', image: '/images/amenities/yoga.webp', note: 'Representative image' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 11. PROJECT GALLERY
// ─────────────────────────────────────────────────────────────────────────────
export const gallery = {
  heading: 'Project Gallery',
  intro: 'Artist’s impressions and actual construction images.',
  items: [
    { src: '/images/gallery/elevation-evening.webp', alt: 'Codename Monopoly elevation at dusk, artist’s impression', caption: 'Elevation at dusk | Artist’s impression' },
    { src: '/images/gallery/elevation-day.webp', alt: 'Codename Monopoly daytime street view, artist’s impression', caption: 'Street view | Artist’s impression' },
    { src: '/images/gallery/elevation-night.webp', alt: 'Codename Monopoly night elevation, artist’s impression', caption: 'Night elevation | Artist’s impression' },
    { src: '/images/gallery/site-progress-wide.webp', alt: 'Actual photo of Codename Monopoly with its glass façade nearly complete', caption: 'Actual image | Latest construction progress' },
    { src: '/images/gallery/site-progress-aerial.webp', alt: 'Aerial actual photo of Codename Monopoly structure, shot on 11 Feb 2026', caption: 'Actual image | Shot on 11.02.2026' },
    { src: '/images/gallery/business-lounge.webp', alt: 'Business lounge with professionals meeting, representative image', caption: 'Business lounge | Representative image' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 12. UNIT PLANS & MASTER PLAN
//     gated: true  → every plan stays blurred (even after a visitor submits the form);
//                    clicking a plan opens the enquiry pop-up.
//     gated: false → plans are clear and open full-size in the image viewer.
// ─────────────────────────────────────────────────────────────────────────────
export const plans = {
  heading: 'Unit Plans & Master Plan',
  intro: 'Explore every level, from street-front retail to Grade-A office floors.',
  gated: true,
  gateText: 'Unlock high-resolution plans',
  groups: [
    {
      tab: 'Master Plan',
      items: [
        { title: 'Ground Floor / Site Plan', subtitle: 'Retail shops, entrance lobby, 22 m & 33.5 m wide roads', src: '/images/plans/ground-floor.webp' },
        { title: '6th Floor Podium (Amenities)', subtitle: 'Lawns, gym, conference rooms, café', src: '/images/plans/sixth-floor-amenities.webp' },
      ],
    },
    {
      tab: 'Office Floors',
      items: [
        { title: '7th to 22nd Floor (Typical)', subtitle: '26 offices per floor | approx. 685 – 916 sq. ft. carpet', src: '/images/plans/typical-7-22.webp' },
        { title: '23rd Floor', subtitle: 'Premium top-floor offices with terrace', src: '/images/plans/twenty-third-floor.webp' },
        { title: '1st Floor', subtitle: 'Office floor', src: '/images/plans/first-floor.webp' },
      ],
    },
    {
      tab: 'Podium & Parking',
      items: [
        { title: '2nd Floor', subtitle: 'Multiplex & parking', src: '/images/plans/second-floor.webp' },
        { title: '3rd Floor', subtitle: 'Multiplex & parking', src: '/images/plans/third-floor.webp' },
        { title: '4th Floor', subtitle: 'Multiplex & parking', src: '/images/plans/fourth-floor.webp' },
        { title: '4th – 6th Robotic Level', subtitle: 'Robotic car parking | 149 cars per level', src: '/images/plans/robotic-parking-4-6.webp' },
      ],
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 13. COST SHEET / PRICING
//     Change `price` to e.g. '₹ 1.85 Cr*' when you have it. Add/remove rows freely.
// ─────────────────────────────────────────────────────────────────────────────
export const costSheet = {
  heading: 'Cost Sheet',
  intro: 'Transparent pricing for offices and retail. Request the detailed cost sheet with current offers.',
  columns: ['Unit Type', 'Location', 'Carpet Area (approx.)', 'Price'],
  rows: [
    { type: 'Retail Shop', floor: 'Ground Floor', area: '730 – 746 sq. ft.', price: 'On Request' },
    { type: 'Office | Compact', floor: '7th – 22nd Floor', area: '685 – 717 sq. ft.', price: 'On Request' },
    { type: 'Office | Mid-size', floor: '7th – 22nd Floor', area: '755 – 800 sq. ft.', price: 'On Request' },
    { type: 'Office | Large', floor: '7th – 22nd Floor', area: '849 – 916 sq. ft.', price: 'On Request' },
    { type: 'Office | Combined Floor Plate', floor: 'Any office floor', area: 'Custom', price: 'On Request' },
  ],
  ctaLabel: 'Get Detailed Cost Sheet',
  notes: [
    'Prices are exclusive of GST, stamp duty, registration and other statutory charges unless stated otherwise.',
    'Carpet areas are approximate and from unfinished wall surfaces; variations up to ±3% may occur.',
    'Prices and availability are subject to change without notice.',
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 14. CONNECTIVITY (travel times as per brochure; indicative, per Google Maps)
// ─────────────────────────────────────────────────────────────────────────────
export const connectivity = {
  heading: 'Rising Soon at the Heart of Vashi',
  intro:
    'Sector 2, Opp. Vashi Bus Depot. Minutes from highways, railway stations, business hubs and the upcoming airport. The address is established.',
  groups: [
    {
      title: 'Infrastructure',
      icon: 'train',
      items: [
        { name: 'Vashi Highway', time: '3 Mins' },
        { name: 'Vashi Railway Station', time: '4 Mins' },
        { name: 'Sanpada Railway Station', time: '7 Mins' },
        { name: 'Eastern Express Highway', time: '18 Mins' },
        { name: 'Navi Mumbai Int’l Airport', time: '26 Mins' },
        { name: 'Chhatrapati Shivaji Maharaj Int’l Airport', time: '40 Mins' },
      ],
    },
    {
      title: 'Hotels',
      icon: 'hotel',
      items: [
        { name: 'Abbott Hotel', time: '1 Min' },
        { name: 'Four Points by Sheraton Vashi', time: '4 Mins' },
        { name: 'Royal Orchid Central Grazia', time: '4 Mins' },
        { name: 'Regenza by Tunga', time: '7 Mins' },
        { name: 'Vivanta Hotel', time: '8 Mins' },
        { name: 'Courtyard Marriott', time: '8 Mins' },
      ],
    },
    {
      title: 'Hospitals',
      icon: 'hospital',
      items: [
        { name: 'MGM Hospital', time: '2 Mins' },
        { name: 'ESIS Hospital', time: '3 Mins' },
        { name: 'PKC Hospital', time: '4 Mins' },
        { name: 'Fortis Hiranandani Hospital', time: '5 Mins' },
        { name: 'New Era Hospitals', time: '5 Mins' },
        { name: 'NMMC Hospital', time: '6 Mins' },
      ],
    },
    {
      title: 'Banks',
      icon: 'bank',
      items: [
        { name: 'YES Bank', time: '2 Mins' },
        { name: 'ICICI Bank', time: '2 Mins' },
        { name: 'Bank of Maharashtra', time: '3 Mins' },
        { name: 'HDFC Bank', time: '6 Mins' },
      ],
    },
    {
      title: 'Restaurants',
      icon: 'food',
      items: [
        { name: 'Navaratna Hotel', time: '1 Min' },
        { name: 'Konkan Queen Seafood', time: '2 Mins' },
        { name: 'Golden Punjab', time: '4 Mins' },
        { name: 'McDonald’s', time: '5 Mins' },
        { name: 'Domino’s Pizza', time: '6 Mins' },
      ],
    },
    {
      title: 'Malls & Shopping',
      icon: 'bag',
      items: [
        { name: 'Inorbit Mall', time: '5 Mins' },
        { name: 'Satra Plaza', time: '5 Mins' },
        { name: 'Raghuleela Mall', time: '6 Mins' },
        { name: 'Grand Central Mall', time: '12 Mins' },
      ],
    },
  ],
  footnote: '*Travel time is indicative and as per Google Maps.',
};

// ─────────────────────────────────────────────────────────────────────────────
// 15. LOCATION MAP
//     mapEmbedUrl: Google Maps → Share → Embed a map → copy only the src="..." URL
// ─────────────────────────────────────────────────────────────────────────────
export const location = {
  heading: 'Location Map',
  intro: 'Sector 2, Vashi: opposite Vashi Bus Depot, next to Abbott Hotel.',
  mapImage: '/images/location-map.webp',
  mapImageAlt: 'Location map of Codename Monopoly, Sector 2 Vashi, showing nearby stations, hotels, hospitals and malls (not to scale)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Codename+Monopoly%2C+23%2C+32%2C+33%2C+Plot+No.+22%2C+next+to+Abbott+Hotel%2C+Sector+2%2C+Vashi%2C+Navi+Mumbai%2C+Maharashtra+400703&z=17&output=embed',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Codename+Monopoly%2C+23%2C+32%2C+33%2C+Plot+No.+22%2C+next+to+Abbott+Hotel%2C+Sector+2%2C+Vashi%2C+Navi+Mumbai%2C+Maharashtra+400703',
};

// ─────────────────────────────────────────────────────────────────────────────
// 16. RERA
//     QR image: /public/images/rera-qr.png (replace the file to change it).
//     projectUrl: the MahaRERA page the QR code opens.
// ─────────────────────────────────────────────────────────────────────────────
export const rera = {
  heading: 'MahaRERA Registration',
  projectName: 'Codename Monopoly',
  registrationNo: 'P51700053764', // ← MahaRERA project registration number
  qrImage: '/images/rera-qr.png',
  website: 'https://maharera.maharashtra.gov.in',
  projectUrl:
    'https://maharerait.mahaonline.gov.in/ProjectSummaryView/ProjectSummaryQRCodeView?id=Q2VydGlmaWNhdGVObz1QNTE3MDAwNTM3NjQmU2NhbnR5cGU9UmVnaXN0cmF0aW9uQ2VydGlmaWNhdGVRUlNjYW4=',
  linkText: 'View registration on MahaRERA',
  note: 'The project is registered with MahaRERA. Details are available on the MahaRERA website under registered projects.',
};

// ─────────────────────────────────────────────────────────────────────────────
// 17. ABOUT THE DEVELOPER
// ─────────────────────────────────────────────────────────────────────────────
export const developer = {
  heading: 'About the Developer',
  name: 'Akshar | Bhagwati',
  legalName: 'Akshar Bhagwati Ventures LLP',
  logo: '/images/brand/akshar-bhagwati-logo.svg', // white-lettering logo for the dark box
  logoAlt: 'Akshar (Inspire Life) and Bhagwati (Innovation in Realty) logos',
  paragraphs: [
    'Codename Monopoly is a joint development by Akshar (Inspire Life) and Bhagwati (Innovation in Realty), bringing together the strengths of two established real estate developers.',
    'Together they bring four decades of combined legacy, 16.5 million sq. ft. of completed area, 70 projects and over 14,000 homes delivered.',
  ],
  stats: [
    { value: '4 Decades', label: 'Of combined legacy' },
    { value: '16.5M sq. ft.', label: 'Completed area' },
    { value: '70', label: 'Projects delivered' },
    { value: '14,000+', label: 'Homes delivered' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 17b. FAQs (shown after the developer section + added to Google as FAQ schema)
//      Set items: [] to hide the section.
// ─────────────────────────────────────────────────────────────────────────────
export const faqs = {
  heading: 'Frequently Asked Questions',
  items: [
    {
      q: 'Where exactly is Codename Monopoly located?',
      a: 'Sector 2, Vashi, Navi Mumbai: opposite Vashi Bus Depot and next to Abbott Hotel, about 4 minutes from Vashi Railway Station and 3 minutes from Vashi Highway.',
    },
    {
      q: 'What is the current construction status?',
      a: 'Structural completion has been achieved. Internal and external finishing, fitments and detailing are in progress, and the project will soon open for fit-outs.',
    },
    {
      q: 'What type of units are available?',
      a: 'Grade-A office spaces on the upper floors (typical floors approx. 685 – 916 sq. ft. carpet) and street-front retail shops on the ground floor. Larger combined office spaces can be discussed on request.',
    },
    {
      q: 'Does every office have a private restroom?',
      a: 'Yes. As per the brochure, each office comes with a private restroom.',
    },
    {
      q: 'What parking facilities are provided?',
      a: 'Multi-level dedicated parking, including robotic car parking on levels 4, 5 and 6.',
    },
    {
      q: 'Who is the developer?',
      a: 'Codename Monopoly is developed by Akshar and Bhagwati, with four decades of combined legacy and 70 projects delivered.',
    },
    {
      q: 'How do I get the price and cost sheet?',
      a: 'Fill in the enquiry form or call / WhatsApp us, and our team will share the latest cost sheet, floor plans and offers.',
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 17c. "BOOK A SITE VISIT" contact section (above the disclaimer)
// ─────────────────────────────────────────────────────────────────────────────
export const contactSection = {
  heading: 'Book a Site Visit',
  intro: 'Visit the Level 23 Sales Lounge at the site. Share your details and our team will call you back.',
  submitLabel: 'Request Call Back',
};

// ─────────────────────────────────────────────────────────────────────────────
// 18. DISCLAIMER (as per brochure)
// ─────────────────────────────────────────────────────────────────────────────
export const disclaimer = {
  heading: 'Disclaimer',
  text: [
    'This website does not constitute an offer or contract of any nature whatsoever between the promoters and the recipient. All transactions in this development shall be subject to and governed by the terms & conditions of the agreement for sale to be entered into between the parties. Recipients are advised to apprise themselves of the necessary and relevant information of the project prior to making any purchase decisions.',
    'This website contains stock and representative images for representation purposes only. No warranty is expressly or impliedly given that the completed development will comply in any degree with such images as depicted. All internal dimensions for the carpet area are from unfinished wall surfaces. Minor variations up to (+/-) 3% in actual carpet areas may occur on account of site conditions / columns / finishes etc. In toilets, the carpet areas are inclusive of ledge walls (if any). Conversion: 1 sq. mtr. = 10.764 sq. ft.; 1 metre = 3.28 feet. Travel times are indicative and as per Google Maps; maps are not to scale.',
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 19. FOOTER
// ─────────────────────────────────────────────────────────────────────────────
export const footer = {
  about: 'Codename Monopoly: Vashi’s most celebrated commercial landmark. Now in fit-out & finishing phase.',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy-policy/' },
    { label: 'Cookie Policy', href: '/cookie-policy/' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
  ],
  copyright: `© ${new Date().getFullYear()} Codename Monopoly. All rights reserved.`,
};

// ─────────────────────────────────────────────────────────────────────────────
// 20. COOKIE BANNER
// ─────────────────────────────────────────────────────────────────────────────
export const cookieBanner = {
  enabled: true,
  // true  = GA4 and Google Ads stay OFF until the visitor clicks Accept (strict, GDPR-style)
  // false = GA4 and Google Ads run by default; Decline switches it off (common in India)
  requireConsent: false,
  text: 'We use cookies to understand how visitors use this site, measure our ads and improve the site.',
  accept: 'Accept',
  decline: 'Decline',
};

// ─────────────────────────────────────────────────────────────────────────────
// 21. LEGAL PAGES (Privacy / Cookie / Terms). Each section: heading + paragraphs.
//     {operator} and {email} are replaced automatically from section 5.
// ─────────────────────────────────────────────────────────────────────────────
export const legalPages = {
  updated: '17 December 2026',
  privacy: {
    title: 'Privacy Policy',
    description: 'How we collect, use and protect personal information submitted on the Codename Monopoly website.',
    sections: [
      { heading: 'Who we are', paragraphs: ['This website is operated by {operator} ("we", "us"). This policy explains how we handle personal information you share with us through this website.'] },
      { heading: 'Information we collect', paragraphs: ['When you submit an enquiry form we collect your name, mobile number, email address, your area of interest, budget range (if provided) and any message. We also record the page, date and time of your enquiry and campaign parameters (such as UTM tags) present in the link you used.', 'We automatically collect limited technical information (device, browser, approximate location, pages viewed) through Google Analytics, as described in our Cookie Policy.'] },
      { heading: 'How we use it', paragraphs: ['To respond to your enquiry, share project information, cost sheets and floor plans, arrange site visits, and send updates about the project by call, SMS, WhatsApp or email. To measure and improve the performance of this website and our campaigns.'] },
      { heading: 'Sharing', paragraphs: ['We may share your enquiry with the project developer and its authorised sales team solely to service your enquiry. We use trusted service providers (such as Google Workspace for storing enquiries and Google Analytics, Google Ads and Microsoft Clarity for measurement). We do not sell your personal information.'] },
      { heading: 'Retention & security', paragraphs: ['We keep enquiry data only as long as needed for the purposes above or as required by law, and we apply reasonable technical and organisational safeguards to protect it.'] },
      { heading: 'Your rights', paragraphs: ['You may ask to access, correct or delete your personal information, or opt out of marketing communication at any time, by writing to {email}. Requests are handled in line with the Digital Personal Data Protection Act, 2023 and other applicable laws.'] },
      { heading: 'Changes', paragraphs: ['We may update this policy from time to time. The latest version will always be available on this page.'] },
    ],
  },
  cookie: {
    title: 'Cookie Policy',
    description: 'How the Codename Monopoly website uses cookies and similar technologies.',
    sections: [
      { heading: 'What are cookies?', paragraphs: ['Cookies are small text files stored on your device by your browser. They help websites work and provide information to site owners.'] },
      { heading: 'Cookies we use', paragraphs: ['Essential: we store your cookie choice in your browser so the banner is not shown again.', 'Analytics: Google Analytics 4 (cookies beginning with _ga) helps us understand how visitors use the site, which pages are popular and which campaigns bring enquiries. The data is aggregated and does not identify you personally.', 'Analytics: Microsoft Clarity (cookies such as _clck and _clsk) records anonymised mouse movements, clicks and scrolling as heatmaps and session replays, so we can improve the page. Text you type into forms is masked and not recorded. If you decline cookies, Clarity runs without cookies.', 'Advertising: Google Ads (cookies such as _gcl_au) measures which of our ads lead to an enquiry and may be used to show our ads to past visitors. Declining cookies switches this off.', 'Embedded content: the Google Maps embed (loaded only when you click to view the map) may set cookies controlled by Google.'] },
      { heading: 'Managing cookies', paragraphs: ['You can accept or decline analytics and advertising cookies using the banner on this site. You can also block or delete cookies in your browser settings, or install the Google Analytics opt-out browser add-on.'] },
      { heading: 'Contact', paragraphs: ['Questions about this policy can be sent to {email}.'] },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    description: 'Terms of use for the Codename Monopoly project website.',
    sections: [
      { heading: 'Use of this website', paragraphs: ['This website is operated by {operator} for providing information about the Codename Monopoly project. By using it you agree to these terms.'] },
      { heading: 'No offer', paragraphs: ['Content on this website is for information only and does not constitute an offer, invitation, advertisement or contract of any kind. Any purchase is governed solely by the agreement for sale executed between the buyer and the promoter, and by the details registered with MahaRERA.'] },
      { heading: 'Accuracy of information', paragraphs: ['Images are artist’s impressions or representative unless marked as actual. Specifications, layouts, amenities, prices and availability are indicative and subject to change without notice by the developer or competent authorities. Please verify all details independently before making any decision.'] },
      { heading: 'Communication consent', paragraphs: ['By submitting your details you authorise us, the developer and their representatives to contact you by call, SMS, WhatsApp or email about this project, even if your number is registered under DND/NDNC.'] },
      { heading: 'Intellectual property', paragraphs: ['Project names, logos, images and content belong to their respective owners and may not be reproduced without permission.'] },
      { heading: 'Limitation of liability', paragraphs: ['We are not liable for any loss arising from reliance on information on this website. Links to third-party websites are provided for convenience only.'] },
      { heading: 'Governing law', paragraphs: ['These terms are governed by the laws of India, subject to the jurisdiction of the courts at Navi Mumbai / Mumbai, Maharashtra.'] },
      { heading: 'Contact', paragraphs: ['For any questions write to {email}.'] },
    ],
  },
  thankYou: {
    title: 'Thank You',
    heading: 'Thank you for your enquiry!',
    text: 'Our relationship manager will get in touch with you shortly with the cost sheet, floor plans and current offers.',
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers (no need to edit below this line)
// ─────────────────────────────────────────────────────────────────────────────
export const whatsappLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;
export const telLink = `tel:${contact.phoneLink}`;
export const gaEnabled = /^G-[A-Z0-9]+$/.test(analytics.ga4Id) && analytics.ga4Id !== 'G-XXXXXXXXXX';
export const adsEnabled = /^AW-[0-9]+$/.test(analytics.googleAdsId);
export const gtmEnabled = /^GTM-[A-Z0-9]+$/.test(analytics.googleTagManagerId);
export const clarityEnabled = /^[a-z0-9]+$/.test(analytics.clarityId);
