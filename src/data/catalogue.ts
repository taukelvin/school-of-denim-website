export type ProductCategory = 'Jeans' | 'Jorts' | 'Cargo Denim' | 'Sets';

export interface ProductVariant {
  id: string;
  /** Clear customer-facing colour label (e.g. "Black", "Washed Black", "Charcoal", "Blue"). */
  colorName: string;
  /** Representative swatch hex matching the garment wash. */
  swatchHex: string;
  /** Unique real product photograph for this colour variation. */
  imageUrl: string;
  /** Optional framing/background class for this colour photograph. */
  imageClassName?: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Primary display category label. */
  category: ProductCategory;
  /** All filter categories this design belongs to (prevents duplicate product records). */
  categories: ProductCategory[];
  /** Exact USD selling price matching the School of Denim WhatsApp Business catalogue. */
  price: number;
  priceLabel: string;
  isEnquiryOnly: boolean;
  /** Optional silhouette label (e.g. "Wide-Leg Jeans" or "Wide-Leg Jorts"). */
  silhouette?: string;
  /** Optional reference note explaining the matched WhatsApp catalogue pricing tier. */
  priceBasis?: string;
  /** True when full garment outline (waistband, pockets, hem) should render uncropped with object-contain. */
  preserveFullFrame?: boolean;
  featured: boolean;
  /** Default real product photograph path. */
  imageUrl: string;
  /** CSS fit/crop framing refinement so garment silhouettes and pockets remain intact. */
  imageClassName?: string;
  imageAlt: string;
  /** Selectable/swipeable colour variations of this exact same design (same cut, pockets, price). */
  variants?: ProductVariant[];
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
 * One design = one product listing.
 * Identical designs differing only in denim colour are grouped as selectable/swipeable
 * colour variations within a single listing at one unified USD selling price.
 * Uses exclusively actual supplied product photographs — zero patterns, sketches, or mockups.
 */
export const CATALOGUE_PRODUCTS: Product[] = [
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

  // --- Grouped Cargo Denim Designs (1 listing per distinct design, 4 colour variations each) ---
  {
    id: 'wide-leg-cargo-jeans',
    slug: 'wide-leg-cargo-jeans',
    name: 'Wide-Leg Cargo Jeans',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jeans'],
    silhouette: 'Wide-Leg Jeans',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Customised jeans ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0000_183aee04.jpg',
    imageClassName: 'object-contain object-center bg-surface-subtle',
    imageAlt: 'Wide-leg double-cargo-pocket denim jeans in Black',
    variants: [
      {
        id: 'black',
        colorName: 'Black',
        swatchHex: '#17191C',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0000_183aee04.jpg',
        imageClassName: 'object-contain object-center bg-surface-subtle',
        imageAlt: 'Wide-leg cargo denim jeans in Black showing structured waistband, buttoned coin flap pocket, stacked double cargo pockets, and contrast edge stitching',
      },
      {
        id: 'washed-black',
        colorName: 'Washed Black',
        swatchHex: '#1E2430',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0001_b101b9aa.jpg',
        imageClassName: 'object-contain object-center bg-surface-subtle',
        imageAlt: 'Wide-leg cargo denim jeans in Washed Black showing deep washed tone, structured waistband, buttoned coin flap pocket, and stacked double cargo pockets',
      },
      {
        id: 'charcoal',
        colorName: 'Charcoal',
        swatchHex: '#3D4145',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0006_6cf1c347.jpg',
        imageClassName: 'object-contain object-center bg-surface-subtle',
        imageAlt: 'Wide-leg cargo denim jeans in Charcoal showing faded grey-black wash, structured waistband, buttoned coin flap pocket, and stacked double cargo pockets',
      },
      {
        id: 'blue',
        colorName: 'Blue',
        swatchHex: '#23466B',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0002_ec16de66.jpg',
        imageClassName: 'object-contain object-center bg-surface-subtle',
        imageAlt: 'Wide-leg cargo denim jeans in Blue showing classic blue wash, structured waistband, buttoned coin flap pocket, stacked double cargo pockets, and light contrast topstitching',
      },
    ],
    summary: 'Full-length wide-leg denim jeans featuring stacked double flap cargo pockets on the front right leg, a buttoned coin flap pocket, and crisp contrast topstitching. Available in four washes at one price.',
    details: [
      'Wide-leg full-length silhouette with straight hem',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Available in Black, Washed Black, Charcoal, and Blue',
    ],
    audienceNote: 'Select your colour and enquire on WhatsApp to confirm available waist size and stock.',
  },
  {
    id: 'wide-leg-cargo-jorts',
    slug: 'wide-leg-cargo-jorts',
    name: 'Wide-Leg Cargo Jorts',
    category: 'Cargo Denim',
    categories: ['Cargo Denim', 'Jorts'],
    silhouette: 'Wide-Leg Jorts',
    price: 15,
    priceLabel: '$15.00',
    priceBasis: 'Matched to Baggy jorts ($15.00)',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: false,
    imageUrl: '/assets/aistudio/IMG-20261220-WA0003_80467851.jpg',
    imageClassName: 'object-contain object-center p-3 bg-canvas',
    imageAlt: 'Wide-leg double-cargo-pocket denim jorts in Black',
    variants: [
      {
        id: 'black',
        colorName: 'Black',
        swatchHex: '#17191C',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0003_80467851.jpg',
        imageClassName: 'object-contain object-center p-3 bg-canvas',
        imageAlt: 'Wide-leg cargo denim jorts in Black showing flared knee-length cut, structured waistband, buttoned coin flap pocket, and stacked double cargo pockets',
      },
      {
        id: 'washed-black',
        colorName: 'Washed Black',
        swatchHex: '#1E2430',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0004_9bc7044c.jpg',
        imageClassName: 'object-contain object-center p-3 bg-canvas',
        imageAlt: 'Wide-leg cargo denim jorts in Washed Black showing deep washed tone, flared proportions, waistband with rivets, and stacked double cargo pockets',
      },
      {
        id: 'charcoal',
        colorName: 'Charcoal',
        swatchHex: '#3D4145',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0007_46fd6788.jpg',
        imageClassName: 'object-contain object-center p-3 bg-canvas',
        imageAlt: 'Wide-leg cargo denim jorts in Charcoal showing faded grey-black wash, flared proportions, buttoned coin flap pocket, and stacked double cargo pockets',
      },
      {
        id: 'blue',
        colorName: 'Blue',
        swatchHex: '#23466B',
        imageUrl: '/assets/aistudio/IMG-20261220-WA0005_8a7fdf3b.jpg',
        imageClassName: 'object-contain object-center p-3 bg-canvas',
        imageAlt: 'Wide-leg cargo denim jorts in Blue showing classic blue wash, structured waistband, buttoned coin flap pocket, stacked double cargo pockets, and contrast stitching',
      },
    ],
    summary: 'Wide-leg knee-length denim jorts carrying the signature stacked double front cargo pockets, coin flap pocket, and crisp contrast seam stitching. Available in four washes at one price.',
    details: [
      'Wide flared knee-length jorts silhouette',
      'Structured waistband with belt loops, zip fly, and metal button',
      'Small buttoned flap pocket beneath the right waistband',
      'Stacked double flap cargo pockets on the front right leg',
      'Curved front left scoop pocket with metal rivets',
      'Available in Black, Washed Black, Charcoal, and Blue',
    ],
    audienceNote: 'Select your colour and enquire on WhatsApp to confirm available waist size and stock.',
  },
];

export const CATEGORY_FILTERS: Array<'All' | ProductCategory> = [
  'All',
  'Jeans',
  'Jorts',
  'Cargo Denim',
  'Sets',
];

export function getDefaultVariant(product: Product): ProductVariant | undefined {
  return product.variants?.[0];
}

export function getVariantById(product: Product, variantId?: string): ProductVariant | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  if (!variantId) return product.variants[0];
  return product.variants.find((v) => v.id === variantId) ?? product.variants[0];
}
