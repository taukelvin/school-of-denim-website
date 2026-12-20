export type ProductCategory = 'Jeans' | 'Jorts' | 'Cargo Denim';

export interface ProductVariant {
  id: string;
  /** Clear customer-facing colour label (e.g. "Black", "Washed Black", "Charcoal", "Blue"). */
  colorName: string;
  /** Representative swatch hex matching the garment wash. */
  swatchHex: string;
  /** Original uploaded product photograph for this colour variation. */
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
  /** Reference note explaining the matched WhatsApp catalogue pricing tier. */
  priceBasis?: string;
  /** True when full garment outline (waistband, pockets, hem) should render uncropped with object-contain. */
  preserveFullFrame?: boolean;
  featured: boolean;
  /** Default original uploaded product photograph path. */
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
}

/**
 * Exact original School of Denim WhatsApp Business catalogue prices (USD).
 * Displayed as a concise reference guide for all established price tiers, including pieces
 * awaiting original uploaded photography.
 */
export const WHATSAPP_PRICE_GUIDE: WhatsAppPriceGuideItem[] = [
  { name: 'Jeans', price: '$10.00' },
  { name: 'Jorts', price: '$12.00' },
  { name: 'Baggy jorts', price: '$15.00' },
  { name: 'Customised jeans', price: '$15.00' },
  { name: 'Customised jorts', price: '$15.00' },
  { name: 'Patched jeans women', price: '$20.00' },
  { name: 'Patched denim women', price: '$20.00' },
  { name: 'Patchwork Jeans', price: '$25.00' },
  { name: 'Patchwork jorts men', price: '$25.00' },
  { name: '2 piece denim', price: '$40.00' },
];

/**
 * Active catalogue containing exclusively original uploaded product photographs supplied by
 * Andile Khumalo — zero AI-generated product images, patterns, sketches, or mockups.
 *
 * One design = one product listing. Identical designs differing only in denim colour are
 * grouped as swipeable/selectable colour variations at one unified USD price.
 */
export const CATALOGUE_PRODUCTS: Product[] = [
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
    featured: true,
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
    featured: true,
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
];

export function getDefaultVariant(product: Product): ProductVariant | undefined {
  return product.variants?.[0];
}

export function getVariantById(product: Product, variantId?: string): ProductVariant | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  if (!variantId) return product.variants[0];
  return product.variants.find((v) => v.id === variantId) ?? product.variants[0];
}
