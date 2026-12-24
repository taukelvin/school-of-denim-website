export type ProductCategory = 'Jeans' | 'Jorts' | 'Cargo Denim' | 'Jackets' | 'Wide-Leg Jeans';

export type ProductDepartment = 'Men' | 'Women';

export type DepartmentFilter = 'All' | ProductDepartment;

export const PRIMARY_DEPARTMENT_LINKS: Array<{ value: DepartmentFilter; label: string }> = [
  { value: 'Men', label: 'MEN' },
  { value: 'Women', label: 'WOMEN' },
  { value: 'All', label: 'ALL CLOTHING' },
];

export interface ProductGalleryImage {
  /** Original uploaded product photograph for this colour variation. */
  imageUrl: string;
  /** Optional framing/background class for this photograph. */
  imageClassName?: string;
  imageAlt: string;
}

export interface ProductVariant {
  id: string;
  /** Clear customer-facing colour label (e.g. "Black", "Washed Black", "Charcoal", "Blue"). */
  colorName: string;
  /** Representative swatch hex matching the garment wash. */
  swatchHex: string;
  /** Primary original uploaded product photograph for this colour variation. */
  imageUrl: string;
  /** Optional framing/background class for this colour photograph. */
  imageClassName?: string;
  imageAlt: string;
  /** Optional supporting photographs shown in both product-card and detail galleries. */
  additionalImages?: ProductGalleryImage[];
  /** Optional standalone photograph rendered solely inside the modal Design Details section (never in carousels). */
  designDetailImage?: ProductGalleryImage;
  /** Variant-specific verified design details displayed only when this colour is selected. */
  designDetails?: string[];
}

export interface GallerySlide {
  key: string;
  variant: ProductVariant;
  variantIndex: number;
  imageUrl: string;
  imageClassName?: string;
  imageAlt: string;
  photoIndex: number;
  totalForVariant: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Primary display category label. */
  category: ProductCategory;
  /** All filter categories this design belongs to (prevents duplicate product records). */
  categories: ProductCategory[];
  /** Primary shopping departments this design belongs to (supports Men-only, Women-only, or unisex). */
  departments: ProductDepartment[];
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
  /** Optional standalone detail photograph rendered solely inside the modal Design Details section (never in carousels). */
  designDetailImage?: ProductGalleryImage;
  /** Product-level design details displayed inside the modal Design Details section when no variant overrides them. */
  designDetails?: string[];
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
    departments: ['Men', 'Women'],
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
        designDetailImage: {
          imageUrl: '/assets/aistudio/IMG-20261224-WA0000_b7384679.jpg',
          imageClassName: 'object-contain object-center bg-canvas',
          imageAlt: 'Wide-leg cargo denim jeans in Charcoal detail photograph showing the right-side School of Denim branding label, left-thigh multi-pocket design, SOD monogram premium button, and rear leather School of Denim patch',
        },
        designDetails: [
          'Right-side School of Denim branding label.',
          'Left-thigh multi-pocket design.',
          'SOD monogram premium button.',
          'Rear leather School of Denim patch.',
          'Wide-leg silhouette.',
        ],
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
    departments: ['Men', 'Women'],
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
  {
    id: 'denim-jacket',
    slug: 'denim-jacket',
    name: 'Denim Jacket',
    category: 'Jackets',
    categories: ['Jackets'],
    departments: ['Men', 'Women'],
    silhouette: 'Denim Jacket',
    price: 20,
    priceLabel: '$20.00',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: true,
    imageUrl: '/assets/aistudio/IMG-20261224-WA0002_341d8c32.jpg',
    imageClassName: 'object-contain object-center bg-surface-subtle',
    imageAlt: 'Structured button-front Denim Jacket in Black with twin square patch chest pockets and metal buttons',
    variants: [
      {
        id: 'black',
        colorName: 'Black',
        swatchHex: '#17191C',
        imageUrl: '/assets/aistudio/IMG-20261224-WA0002_341d8c32.jpg',
        imageClassName: 'object-contain object-center bg-surface-subtle',
        imageAlt: 'Front view of the School of Denim Jacket in Black showing classic collar, silver button front, twin square patch chest pockets, and contrast stitching',
        additionalImages: [
          {
            imageUrl: '/assets/aistudio/IMG-20261224-WA0005_23c01d58.jpg',
            imageClassName: 'object-contain object-center bg-surface-subtle',
            imageAlt: 'Supporting front view of the School of Denim Jacket in Black highlighting the textured dark denim wash and topstitching',
          },
          {
            imageUrl: '/assets/aistudio/IMG-20261224-WA0001_ad716f96.jpg',
            imageClassName: 'object-contain object-center bg-surface-subtle',
            imageAlt: 'Detail view of the School of Denim Jacket in Black with close-up inset of the inside collar silhouette emblem',
          },
        ],
      },
      {
        id: 'blue',
        colorName: 'Blue',
        swatchHex: '#254B7C',
        imageUrl: '/assets/aistudio/IMG-20261224-WA0004_c727db23.jpg',
        imageClassName: 'object-contain object-center bg-surface-subtle',
        imageAlt: 'Front view of the School of Denim Jacket in Blue showing classic collar, silver button front, twin square patch chest pockets, and contrast stitching',
        additionalImages: [
          {
            imageUrl: '/assets/aistudio/IMG-20261224-WA0003_5f50bddf.jpg',
            imageClassName: 'object-contain object-center bg-surface-subtle',
            imageAlt: 'Supporting front view of the School of Denim Jacket in Blue showing deeper indigo wash and structured seam detailing',
          },
        ],
      },
    ],
    summary: 'Structured button-front denim jacket featuring a crisp spread collar, twin square patch chest pockets, silver metal buttons, and the School of Denim silhouette neck emblem. Available in Black and Blue at US$20.00.',
    details: [
      'Classic structured button-front silhouette with straight hem',
      'Twin square patch chest pockets with crisp contrast edge stitching',
      'Silver metal shank buttons down the front placket',
      'Buttoned cuffs and classic pointed spread collar',
      'School of Denim silhouette emblem printed inside the neck',
      'Available in Black and Blue at US$20.00 each',
    ],
    audienceNote: 'Select Black or Blue and enquire on WhatsApp to confirm available sizing and stock.',
  },
  {
    id: 'two-tone-patchwork-wide-leg-jeans',
    slug: 'two-tone-patchwork-wide-leg-jeans',
    name: 'Two-Tone Patchwork Wide-Leg Jeans',
    category: 'Wide-Leg Jeans',
    categories: ['Wide-Leg Jeans', 'Jeans'],
    departments: ['Men', 'Women'],
    silhouette: 'Wide-Leg Jeans',
    price: 20,
    priceLabel: '$20.00',
    isEnquiryOnly: false,
    preserveFullFrame: true,
    featured: true,
    imageUrl: '/assets/aistudio/IMG-20261224-WA0009_db945856.jpg',
    imageClassName: 'object-contain object-center p-3 bg-canvas',
    imageAlt: 'Two-Tone Patchwork Wide-Leg Jeans combining blue upper denim and black lower leg panels with a relaxed wide-leg cut',
    variants: [
      {
        id: 'blue-black',
        colorName: 'Blue / Black',
        swatchHex: '#1F2F42',
        imageUrl: '/assets/aistudio/IMG-20261224-WA0009_db945856.jpg',
        imageClassName: 'object-contain object-center p-3 bg-canvas',
        imageAlt: 'Two-Tone Patchwork Wide-Leg Jeans in Blue / Black combining blue upper denim and black lower leg panels with a relaxed wide-leg cut',
        designDetailImage: {
          imageUrl: '/assets/aistudio/IMG-20261224-WA0008_ca125666.jpg',
          imageClassName: 'object-contain object-center bg-canvas',
          imageAlt: 'Two-Tone Patchwork Wide-Leg Jeans in Blue / Black detail photograph showing the right-side School of Denim branding label, SOD monogram premium button, rear leather School of Denim patch, and blue-and-black two-tone denim construction',
        },
        designDetails: [
          'Blue and black two-tone denim construction.',
          'Wide-leg silhouette.',
          'School of Denim side-seam branding.',
          'Premium SOD monogram button.',
          'Rear leather School of Denim branded patch.',
        ],
      },
      {
        id: 'light-blue-medium-blue',
        colorName: 'Light Blue / Medium Blue',
        swatchHex: '#5B8EC9',
        imageUrl: '/assets/aistudio/IMG-20261224-WA0013_9ceb6477.jpg',
        imageClassName: 'object-contain object-center p-3 bg-canvas',
        imageAlt: 'Two-Tone Patchwork Wide-Leg Jeans in Light Blue / Medium Blue combining light blue upper denim and medium blue lower leg panels with a relaxed wide-leg cut',
        designDetailImage: {
          imageUrl: '/assets/aistudio/IMG-20261224-WA0010_c1c76ac9.jpg',
          imageClassName: 'object-contain object-center bg-canvas',
          imageAlt: 'Two-Tone Patchwork Wide-Leg Jeans in Light Blue / Medium Blue detail photograph showing the right-side School of Denim branding label, SOD monogram premium button, rear leather School of Denim patch, and light-and-medium-blue two-tone denim construction',
        },
        designDetails: [
          'Light blue and medium blue two-tone denim construction.',
          'Wide-leg silhouette.',
          'School of Denim side-seam branding.',
          'Premium SOD monogram button.',
          'Rear leather School of Denim branded patch.',
        ],
      },
    ],
    summary: 'Two-tone wide-leg jeans combining contrasting denim panels for a distinctive look. Available in Blue / Black and Light Blue / Medium Blue at US$20.00, finished with signature School of Denim branding and premium detailing.',
    details: [
      'Two-tone contrast panel construction across upper and lower leg',
      'Relaxed wide-leg full-length silhouette with straight hem',
      'Classic five-pocket styling with belt loops and metal rivets',
      'Premium front button featuring the SOD monogram',
      'School of Denim woven side-seam branding label',
      'Rear leather School of Denim branded waist patch',
      'Available in Blue / Black and Light Blue / Medium Blue at US$20.00 each',
    ],
    audienceNote: 'Select your colour and enquire on WhatsApp to confirm available waist sizes and stock.',
  },
];

export const CATEGORY_FILTERS: Array<'All' | ProductCategory> = [
  'All',
  'Jeans',
  'Wide-Leg Jeans',
  'Jorts',
  'Cargo Denim',
  'Jackets',
];

export function getDefaultVariant(product: Product): ProductVariant | undefined {
  return product.variants?.[0];
}

export function getVariantById(product: Product, variantId?: string): ProductVariant | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  if (!variantId) return product.variants[0];
  return product.variants.find((v) => v.id === variantId) ?? product.variants[0];
}

/** Flattens colour variants and any supporting carousel photos into ordered slides. */
export function buildGallerySlides(variants: ProductVariant[]): GallerySlide[] {
  const slides: GallerySlide[] = [];
  variants.forEach((variant, variantIndex) => {
    const extras = variant.additionalImages ?? [];
    const totalForVariant = 1 + extras.length;
    slides.push({
      key: `${variant.id}-0`,
      variant,
      variantIndex,
      imageUrl: variant.imageUrl,
      imageClassName: variant.imageClassName,
      imageAlt: variant.imageAlt,
      photoIndex: 0,
      totalForVariant,
    });
    extras.forEach((extra, extraIdx) => {
      slides.push({
        key: `${variant.id}-${extraIdx + 1}`,
        variant,
        variantIndex,
        imageUrl: extra.imageUrl,
        imageClassName: extra.imageClassName ?? variant.imageClassName,
        imageAlt: extra.imageAlt,
        photoIndex: extraIdx + 1,
        totalForVariant,
      });
    });
  });
  return slides;
}
