export interface StoreConfig {
  /** Official School of Denim WhatsApp number in international format with no + or spaces. */
  whatsappNumber: string;
  /** Optional verified social account URLs — only rendered publicly when provided. */
  instagramUrl: string;
  tiktokUrl: string;
  facebookUrl: string;
}

export const BRAND_INFO = {
  name: 'School of Denim',
  founder: 'Andile Khumalo',
  founderRole: 'Founder, Owner, Tailor & Fashion Designer',
  location: 'Bulawayo, Zimbabwe',
  domain: 'https://schoolofdenim.co.zw',
  hostname: 'schoolofdenim.co.zw',
  registrar: 'OneDomain',
  defaultNameservers: ['ns1.newserverbox.com', 'ns2.newserverbox.com'],
  startedDate: 'April 2024',
  sewingMachineDate: 'October 2025',
  currency: 'USD',
  officialPhoneDisplay: '+263 78 909 3123',
  officialPhoneHref: 'tel:+263789093123',
  officialWhatsAppDigits: '263789093123',
  officialWhatsAppBaseUrl: 'https://wa.me/263789093123',
  officialEmail: 'schoolofdenimbyo@gmail.com',
  officialEmailHref: 'mailto:schoolofdenimbyo@gmail.com',
  defaultWhatsAppMessage:
    'Hello Andile, I found School of Denim through your website. I would like to enquire about your denim products.',
} as const;

/**
 * Official static configuration for deployment to schoolofdenim.co.zw.
 */
export const DEFAULT_STORE_CONFIG: StoreConfig = {
  whatsappNumber: BRAND_INFO.officialWhatsAppDigits,
  instagramUrl: '',
  tiktokUrl: '',
  facebookUrl: '',
};

export const STORE_CONFIG_STORAGE_KEY = 'school_of_denim_store_config_v1';
export const CART_STORAGE_KEY = 'school_of_denim_bag_v1';

/** Verified hero & atelier photographs generated for School of Denim */
export const EDITORIAL_IMAGES = {
  hero: '/src/assets/images/hero_editorial_denim_1797614524418.jpg',
  atelier: '/src/assets/images/atelier_young_tailor_craft_1797615271339.jpg',
} as const;
