export type ProductCategory = 'Jeans' | 'Jorts' | 'Sets' | 'Jackets' | 'Shirts';

export type PlateStyle =
  | 'jorts_light'
  | 'patched_denim_women'
  | 'baggy_jorts_dark'
  | 'customised_jeans_panel'
  | 'customised_jorts_washed'
  | 'classic_jeans'
  | 'denim_jackets_enquiry'
  | 'denim_shirts_enquiry';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  /** Exact USD price from the WhatsApp Business catalogue, or null for custom/enquiry categories. */
  price: number | null;
  priceLabel: string;
  isEnquiryOnly: boolean;
  featured: boolean;
  /** Dedicated generated fashion photograph path when available (unique per product, never reused). */
  imageUrl?: string;
  /** CSS crop/framing refinement so models are framed strictly neck-down with zero visible faces. */
  imageClassName?: string;
  imageAlt: string;
  /** Unique bespoke garment construction plate when no photo has been generated yet. */
  plateStyle?: PlateStyle;
  summary: string;
  details: string[];
  audienceNote: string;
}

/**
 * Verified catalogue entries sourced directly from the School of Denim WhatsApp Business catalogue
 * plus enquiry-only categories (Denim Jackets & Denim Shirts) with zero invented prices.
 * No duplicate entries.
 */
export const CATALOGUE_PRODUCTS: Product[] = [
  {
    id: '2-piece-denim',
    slug: '2-piece-denim',
    name: '2 Piece Denim',
    category: 'Sets',
    price: 40,
    priceLabel: '$40.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_two_piece_denim_1797614523197.jpg',
    imageClassName: 'object-bottom scale-[1.10] origin-bottom',
    imageAlt: 'Matching black two-piece denim set with boxy short-sleeve shirt and baggy jorts featuring white contrast topstitching, photographed from the neck down',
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
    price: 25,
    priceLabel: '$25.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_patchwork_jorts_men_1797614525919.jpg',
    imageClassName: 'object-center',
    imageAlt: 'Men’s baggy medium-wash patchwork denim jorts with layered distressed panels and raw hems, photographed from the waist down',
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
    price: 20,
    priceLabel: '$20.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_patched_jeans_women_1797614526443.jpg',
    imageClassName: 'object-center',
    imageAlt: 'Women’s light-wash wide-leg denim jeans with vertical taupe-grey contrast side panels, photographed from the waist down',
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
    price: 25,
    priceLabel: '$25.00',
    isEnquiryOnly: false,
    featured: true,
    imageUrl: '/src/assets/images/product_patchwork_jeans_1797614526554.jpg',
    imageClassName: 'object-center',
    imageAlt: 'Reconstructed dark charcoal and washed-grey wavy-panel patchwork denim jeans flat-lay studio photograph',
    summary: 'Reconstructed dark charcoal and washed-slate jeans assembled with curved wavy panels and contrast seams.',
    details: [
      'Asymmetric curved patchwork construction',
      'Mixed charcoal and washed-grey denim panels',
      'Reinforced seam stitching',
      'Distinctive one-of-one visual rhythm',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm exact measurements and piece availability.',
  },
  {
    id: 'jorts',
    slug: 'jorts',
    name: 'Jorts',
    category: 'Jorts',
    price: 12,
    priceLabel: '$12.00',
    isEnquiryOnly: false,
    featured: false,
    plateStyle: 'jorts_light',
    imageAlt: 'Light-wash wide-cut denim jorts garment silhouette plate',
    summary: 'Everyday light-wash denim jorts cut with a relaxed, wide leg for warm Bulawayo days.',
    details: [
      'Classic light-wash denim',
      'Relaxed wide-leg knee silhouette',
      'Standard five-pocket construction',
      'Easy daily streetwear staple',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm available waist sizes.',
  },
  {
    id: 'patched-denim-women',
    slug: 'patched-denim-women',
    name: 'Patched Denim Women',
    category: 'Jeans',
    price: 20,
    priceLabel: '$20.00',
    isEnquiryOnly: false,
    featured: false,
    plateStyle: 'patched_denim_women',
    imageAlt: 'Women’s medium-wash wide-leg patched denim jeans silhouette plate',
    summary: 'Medium-wash women’s wide-leg denim tailored with bold geometric patching and reworked rear styling.',
    details: [
      'Medium-wash wide-leg silhouette',
      'Signature geometric patched detail',
      'Structured cotton denim drape',
      'Individually finished by hand',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm current stock and fit.',
  },
  {
    id: 'baggy-jorts',
    slug: 'baggy-jorts',
    name: 'Baggy Jorts',
    category: 'Jorts',
    price: 15,
    priceLabel: '$15.00',
    isEnquiryOnly: false,
    featured: false,
    plateStyle: 'baggy_jorts_dark',
    imageAlt: 'Dark charcoal oversized baggy denim jorts silhouette plate',
    summary: 'Oversized dark charcoal denim jorts designed for generous volume and effortless urban layering.',
    details: [
      'Dark charcoal washed denim',
      'Generous oversized baggy leg opening',
      'Below-the-knee urban length',
      'Sturdy topstitched seam work',
    ],
    audienceNote: 'Enquire on WhatsApp to confirm size options.',
  },
  {
    id: 'customised-jeans',
    slug: 'customised-jeans',
    name: 'Customised Jeans',
    category: 'Jeans',
    price: 15,
    priceLabel: '$15.00',
    isEnquiryOnly: false,
    featured: false,
    plateStyle: 'customised_jeans_panel',
    imageAlt: 'Light-wash customised jeans with spliced contrast leg panels silhouette plate',
    summary: 'Light-wash denim jeans reworked with contrast spliced outer panels and custom stitched accents.',
    details: [
      'Contrast outer-leg panel splice',
      'Relaxed straight-to-wide fit',
      'Custom stitched seam reconstruction',
      'Ideal base for personal expression',
    ],
    audienceNote: 'Message on WhatsApp to ask about available customised pairs or personal requests.',
  },
  {
    id: 'customised-jorts',
    slug: 'customised-jorts',
    name: 'Customised Jorts',
    category: 'Jorts',
    price: 15,
    priceLabel: '$15.00',
    isEnquiryOnly: false,
    featured: false,
    plateStyle: 'customised_jorts_washed',
    imageAlt: 'Washed dark charcoal customised denim jorts with raw hem silhouette plate',
    summary: 'Washed charcoal denim jorts reworked with raw hems, tonal fades, and bespoke stitched finishing.',
    details: [
      'Washed charcoal denim base',
      'Raw-edge finished hem',
      'Custom seam and pocket styling',
      'Relaxed mid-to-long jorts cut',
    ],
    audienceNote: 'Message on WhatsApp for available sizes and finish details.',
  },
  {
    id: 'jeans',
    slug: 'jeans',
    name: 'Jeans',
    category: 'Jeans',
    price: 10,
    priceLabel: '$10.00',
    isEnquiryOnly: false,
    featured: false,
    plateStyle: 'classic_jeans',
    imageAlt: 'Classic denim jeans garment pattern silhouette plate',
    summary: 'Accessible everyday denim jeans selected and prepared in Bulawayo for versatile styling.',
    details: [
      'Classic full-length denim cut',
      'Everyday five-pocket construction',
      'Curated wash selection',
      'Ready to wear or customise further',
    ],
    audienceNote: 'Enquire on WhatsApp for currently available washes and sizes.',
  },
  {
    id: 'denim-jackets-custom',
    slug: 'denim-jackets',
    name: 'Denim Jackets',
    category: 'Jackets',
    price: null,
    priceLabel: 'Price on enquiry',
    isEnquiryOnly: true,
    featured: false,
    plateStyle: 'denim_jackets_enquiry',
    imageAlt: 'Custom denim jacket construction pattern plate',
    summary: 'Classic, oversized, customised, and patchwork denim jackets made or reworked to enquiry.',
    details: [
      'Classic trucker & oversized silhouettes',
      'Optional patchwork or panel customisation',
      'Built to order or reworked from denim pieces',
      'Final price confirmed directly on WhatsApp',
    ],
    audienceNote: 'Custom-order category — enquire on WhatsApp for design options and pricing.',
  },
  {
    id: 'denim-shirts-custom',
    slug: 'denim-shirts',
    name: 'Denim Shirts',
    category: 'Shirts',
    price: null,
    priceLabel: 'Price on enquiry',
    isEnquiryOnly: true,
    featured: false,
    plateStyle: 'denim_shirts_enquiry',
    imageAlt: 'Custom denim shirt construction pattern plate',
    summary: 'Men’s, women’s, oversized, and customised denim shirts prepared to personal enquiry.',
    details: [
      'Men’s, women’s, and oversized fits',
      'Button-up collar and chest pocket detailing',
      'Contrast stitching or patchwork options',
      'Final price confirmed directly on WhatsApp',
    ],
    audienceNote: 'Custom-order category — enquire on WhatsApp for design options and pricing.',
  },
];

export const CATEGORY_FILTERS: Array<'All' | ProductCategory> = [
  'All',
  'Jeans',
  'Jorts',
  'Sets',
  'Jackets',
  'Shirts',
];
