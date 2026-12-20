export type ProductCategory = 'Jeans' | 'Jorts' | 'Cargo Denim' | 'Sets';

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Primary display category label. */
  category: ProductCategory;
  /** All filter categories this record belongs to (prevents duplicate product records). */
  categories: ProductCategory[];
  /** Exact USD selling price matching the School of Denim WhatsApp Business catalogue, or null for Coming Soon items. */
  price: number | null;
  priceLabel: string;
  isEnquiryOnly: boolean;
  /** Marks upcoming designs displayed strictly in the separate Coming Soon section (never purchasable). */
  isComingSoon?: boolean;
  /** Short status label shown for Coming Soon entries. */
  statusLabel?: string;
  /** Optional wash/colour label. */
  wash?: string;
  /** Optional silhouette label (e.g. "Wide-Leg Jeans" or "Wide-Leg Jorts"). */
  silhouette?: string;
  /** Optional reference note explaining the matched WhatsApp catalogue pricing tier. */
  priceBasis?: string;
  /** True when full garment outline (waistband, pockets, hem) should render uncropped with object-contain. */
  preserveFullFrame?: boolean;
  featured: boolean;
  /** Unique real product photograph path (strictly one photo per product, never reused). */
  imageUrl: string;
  /** CSS fit/crop framing refinement so garment silhouettes and pockets remain intact. */
  imageClassName?: string;
  imageAlt: string;
  summary: string;
  details: string[];
  audienceNote: string;
}

export interface WhatsAppPriceGuideItem {
  name: string;
  price: string;
  category: ProductCategory;
}

/**
 * Exact original School of Denim WhatsApp Business catalogue prices (USD).
 * Displayed as a concise reference guide so customers know every established price tier.
 */
export const WHATSAPP_PRICE_GUIDE: WhatsAppPriceGuideItem[] = [
  { name: 'Jeans', price: '$10.00', category: 'Jeans' },
  { name: 'Jorts', price: '$12.00', category: 'Jorts' },
  { name: 'Baggy jorts', price: '$15.00', category: 'Jorts' },
  { name: 'Customised jeans', price: '$15.00', category: 'Jeans' },
  { name: 'Customised jorts', price: '$15.00', category: 'Jorts' },
  { name: 'Patched jeans women', price: '$20.00', category: 'Jeans' },
  { name: 'Patched denim women', price: '$20.00', category: 'Jeans' },
  { name: 'Patchwork Jeans', price: '$25.00', category: 'Jeans' },
  { name: 'Patchwork jorts men', price: '$25.00', category: 'Jorts' },
  { name: '2 piece denim', price: '$40.00', category: 'Sets' },
];

/**
 * Verified catalogue using exclusively actual supplied product photographs.
 * Zero sewing patterns, technical sketches, illustrations, mockups, or duplicate images.
 *
 * Active catalogue: 10 priced USD items (each with a unique photograph).
 * Separate Coming Soon section: 2 upcoming Washed Charcoal cargo items (no Add to Bag).
 */
export const CATALOGUE_PRODUCTS: Product[] = [
  // --- Active Featured Collection (original WhatsApp catalogue photography) ---
  {
    id: '2-piece-denim',
    slug: '2-piece-denim',
    name: '2 Piece Denim',
    category: 'Sets',
    categories: ['Sets'],
    price: 40,
    priceLabel: '$40.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_two_piece_denim_1797614523197.jpg',
    imageClassName: 'object-bottom scale-[1.06] origin-bottom',
    imageAlt: 'Matching black two-piece denim set with boxy short-sleeve shirt and baggy jorts featuring white contrast topstitching',
    summary: 'Coordinated short-sleeve boxy denim shirt and baggy knee-length jorts finished with crisp contrast stitching.',
    details: [
      'Matching two-piece denim outfit',
      'Boxy button-up top with front patch pockets',
      'Relaxed baggy jorts silhouette',
      'Visible contrast seam topstitching',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm size and availability.',
  },
  {
    id: 'patchwork-jorts-men',
    slug: 'patchwork-jorts-men',
    name: 'Patchwork Jorts Men',
    category: 'Jorts',
    categories: ['Jorts'],
    price: 25,
    priceLabel: '$25.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_patchwork_jorts_men_1797614525919.jpg',
    imageClassName: 'object-center',
    imageAlt: 'Men’s baggy medium-wash patchwork denim jorts with layered distressed panels and raw hems',
    summary: 'Layered medium-wash men’s jorts constructed with multi-panel patchwork and textured frayed edges.',
    details: [
      'Baggy below-the-knee jorts cut',
      'Multi-layer stitched patchwork panels',
      'Frayed raw-edge seam and hem detailing',
      'Individually reconstructed finish',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm waist size and current piece details.',
  },
  {
    id: 'patched-jeans-women',
    slug: 'patched-jeans-women',
    name: 'Patched Jeans Women',
    category: 'Jeans',
    categories: ['Jeans'],
    price: 20,
    priceLabel: '$20.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_patched_jeans_women_1797614526443.jpg',
    imageClassName: 'object-center',
    imageAlt: 'Women’s light-wash wide-leg denim jeans with vertical taupe-grey contrast side panels',
    summary: 'Light-wash wide-leg women’s jeans accented with stitched contrast fabric panels running down each outer leg.',
    details: [
      'High-waisted wide-leg denim cut',
      'Full-length contrast outer-leg panels',
      'Clean topstitched vertical seam lines',
      'Light-wash everyday cotton denim',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm sizing and wash.',
  },
  {
    id: 'patchwork-jeans',
    slug: 'patchwork-jeans',
    name: 'Patchwork Jeans',
    category: 'Jeans',
    categories: ['Jeans'],
    price: 25,
    priceLabel: '$25.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_patchwork_jeans_1797614526554.jpg',
    imageClassName: 'object-center',
    imageAlt: 'Reconstructed dark charcoal and washed-grey wavy-panel patchwork denim jeans',
    summary: 'Reconstructed dark charcoal and washed-slate jeans assembled with curved wavy panels and contrast seams.',
    details: [
      'Asymmetric curved patchwork construction',
      'Mixed charcoal and washed-grey denim panels',
      'Reinforced seam stitching',
      'Distinctive one-of-one visual rhythm',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm exact measurements and piece availability.',
  },

  // --- Active Cargo Denim Collection (supplied wide-leg cargo jeans & jorts) ---
  // Full-length wide-leg cargo jeans matched to WhatsApp "Customised jeans" ($15.00) tier
  {
    id: 'cargo-jeans-black',
    slug: 'wide-leg-cargo-jeans-black',
    name: 'Wide-Leg Cargo Jeans — Black',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jeans'],
    silhouette: 'Wide-Leg Jeans',
    wash: 'Black',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Customised jeans ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0000_183aee04.jpg',
    imageClassName: 'object-contain object-center bg-surface-subtle',
    imageAlt: 'Wide-leg black cargo denim jeans showing structured waistband, buttoned coin flap pocket, stacked double front cargo pockets, and contrast edge stitching',
    summary: 'Full-length wide-leg black cargo jeans featuring stacked double flap pockets on the front right leg, a buttoned coin flap pocket, and crisp contrast topstitching.',
    details: [
      'Wide-leg full-length silhouette with straight hem',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Visible contrast double-needle seam and pocket edge stitching',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist size and stock.',
  },
  {
    id: 'cargo-jeans-dark-indigo',
    slug: 'wide-leg-cargo-jeans-dark-indigo',
    name: 'Wide-Leg Cargo Jeans — Dark Indigo',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jeans'],
    silhouette: 'Wide-Leg Jeans',
    wash: 'Dark Indigo',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Customised jeans ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0001_b101b9aa.jpg',
    imageClassName: 'object-contain object-center bg-surface-subtle',
    imageAlt: 'Wide-leg dark indigo washed-black cargo denim jeans showing structured waistband, buttoned coin flap pocket, stacked double front cargo pockets, and contrast edge stitching',
    summary: 'Deep indigo / washed-black wide-leg cargo jeans pairing utility double cargo pocket construction with clean vertical outseam stitching.',
    details: [
      'Wide-leg full-length silhouette in deep indigo-black wash',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Contrast edge stitching along pocket flaps, seams, and hem',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist size and stock.',
  },
  {
    id: 'cargo-jeans-blue-denim',
    slug: 'wide-leg-cargo-jeans-blue-denim',
    name: 'Wide-Leg Cargo Jeans — Blue Denim',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jeans'],
    silhouette: 'Wide-Leg Jeans',
    wash: 'Blue Denim',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Customised jeans ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0002_ec16de66.jpg',
    imageClassName: 'object-contain object-center bg-surface-subtle',
    imageAlt: 'Wide-leg blue cargo denim jeans with classic deep blue wash, structured waistband, buttoned coin flap pocket, stacked double cargo pockets, and light contrast topstitching',
    summary: 'Classic blue wide-leg cargo jeans cut with high-rise waistband tailoring, stacked double thigh cargo pockets, and light contrast stitching.',
    details: [
      'Wide-leg full-length silhouette in deep blue denim wash',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Light contrast topstitching tracing seams, pockets, and hem',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist size and stock.',
  },

  // Wide-leg cargo jorts matched to WhatsApp "Baggy jorts" ($15.00) tier
  {
    id: 'cargo-jorts-black',
    slug: 'wide-leg-cargo-jorts-black',
    name: 'Wide-Leg Cargo Jorts — Black',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jorts'],
    silhouette: 'Wide-Leg Jorts',
    wash: 'Black',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Baggy jorts ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0003_80467851.jpg',
    imageClassName: 'object-contain object-center p-3 bg-canvas',
    imageAlt: 'Wide-leg black cargo denim jorts showing flared knee-length cut, structured waistband, buttoned coin flap pocket, stacked double cargo pockets, and crisp contrast edge stitching',
    summary: 'Wide-leg black cargo jorts carrying the signature stacked double front cargo pockets, coin flap pocket, and crisp contrast seam stitching.',
    details: [
      'Wide flared knee-length jorts silhouette',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'High-definition contrast stitching along pockets, outseam, and hem',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist size and stock.',
  },
  {
    id: 'cargo-jorts-dark-indigo',
    slug: 'wide-leg-cargo-jorts-dark-indigo',
    name: 'Wide-Leg Cargo Jorts — Dark Indigo',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jorts'],
    silhouette: 'Wide-Leg Jorts',
    wash: 'Dark Indigo',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Baggy jorts ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0004_9bc7044c.jpg',
    imageClassName: 'object-contain object-center p-3 bg-canvas',
    imageAlt: 'Wide-leg dark indigo washed-black cargo denim jorts showing flared proportions, waistband with rivets, buttoned coin flap pocket, and stacked double cargo pockets',
    summary: 'Deep indigo / washed-black wide-leg cargo jorts proportioned with generous leg width, stacked double cargo pockets, and fine edge stitching.',
    details: [
      'Wide flared knee-length jorts silhouette in deep indigo-black wash',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Fine light-edge topstitching across seams and hem',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist size and stock.',
  },
  {
    id: 'cargo-jorts-blue-denim',
    slug: 'wide-leg-cargo-jorts-blue-denim',
    name: 'Wide-Leg Cargo Jorts — Blue Denim',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jorts'],
    silhouette: 'Wide-Leg Jorts',
    wash: 'Blue Denim',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Baggy jorts ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0005_8a7fdf3b.jpg',
    imageClassName: 'object-contain object-center p-3 bg-canvas',
    imageAlt: 'Wide-leg blue cargo denim jorts with classic blue wash, structured waistband, buttoned coin flap pocket, stacked double cargo pockets, and visible contrast stitching',
    summary: 'Classic blue wide-leg cargo jorts featuring crisp contrast topstitching, stacked double thigh pockets, and balanced flared proportions.',
    details: [
      'Wide flared knee-length jorts silhouette in classic blue denim',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Visible contrast stitching highlighting flaps, outseam, and hem',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist size and stock.',
  },

  // --- Separate Coming Soon Section (strictly 2 items, not available for purchase) ---
  {
    id: 'cargo-jeans-washed-charcoal',
    slug: 'wide-leg-cargo-jeans-washed-charcoal',
    name: 'Wide-Leg Cargo Jeans — Washed Charcoal',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jeans'],
    silhouette: 'Wide-Leg Jeans',
    wash: 'Washed Charcoal',
    price: null,
    priceLabel: 'Coming Soon',
    isEnquiryOnly: true,
    isComingSoon: true,
    statusLabel: 'Coming Soon',
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0006_6cf1c347.jpg',
    imageClassName: 'object-contain object-center bg-surface-subtle',
    imageAlt: 'Upcoming wide-leg washed charcoal cargo denim jeans showing faded black-grey denim grain, structured waistband, buttoned flap coin pocket, and stacked double cargo pockets',
    summary: 'Upcoming wide-leg washed charcoal denim release with faded black-grey grain, stacked double cargo flap pockets, and relaxed full-volume drape.',
    details: [
      'Generous wide-leg silhouette with relaxed full-length drape',
      'Washed charcoal / faded black denim surface texture',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Subtle tonal-to-light topstitching on seams and flaps',
    ],
    audienceNote: 'Coming soon — not currently available for purchase. Message on WhatsApp for release updates.',
  },
  {
    id: 'cargo-jorts-washed-charcoal',
    slug: 'wide-leg-cargo-jorts-washed-charcoal',
    name: 'Wide-Leg Cargo Jorts — Washed Charcoal',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jorts'],
    silhouette: 'Wide-Leg Jorts',
    wash: 'Washed Charcoal',
    price: null,
    priceLabel: 'Coming Soon',
    isEnquiryOnly: true,
    isComingSoon: true,
    statusLabel: 'Coming Soon',
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0007_46fd6788.jpg',
    imageClassName: 'object-contain object-center p-3 bg-canvas',
    imageAlt: 'Upcoming wide-leg washed charcoal cargo denim jorts showing faded black-grey grain, structured waistband, buttoned coin flap pocket, and stacked double cargo pockets',
    summary: 'Upcoming wide-leg washed charcoal cargo jorts featuring textured black-grey wash, double stacked cargo flap pockets, and clean stitched hems.',
    details: [
      'Wide flared knee-length jorts silhouette in washed charcoal denim',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Reinforced double-needle stitching across seams and hem',
    ],
    audienceNote: 'Coming soon — not currently available for purchase. Message on WhatsApp for release updates.',
  },
];

export const CATEGORY_FILTERS: Array<'All' | ProductCategory> = [
  'All',
  'Jeans',
  'Jorts',
  'Cargo Denim',
  'Sets',
];
