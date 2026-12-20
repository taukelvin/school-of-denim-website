import { BRAND_INFO } from '../config/brand';
import type { Product, ProductVariant } from '../data/catalogue';

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}

/** Unique storage/React key distinguishing different colour variations of the same design. */
export function getCartItemKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}::${variantId}` : productId;
}

/** Strips non-digits so phone numbers match wa.me requirements. */
export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

/** Always builds a valid https://wa.me URL using the official School of Denim number. */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string | null {
  const clean = sanitizeWhatsAppNumber(phoneDigits || BRAND_INFO.officialWhatsAppDigits);
  if (clean.length < 9) return null;
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function buildProductEnquiryMessage(
  product: Product,
  quantity = 1,
  variant?: ProductVariant,
): string {
  const lineTotal = product.price * quantity;
  const lines = [
    `Hello Andile, I found ${BRAND_INFO.name} through your website.`,
    `I would like to order / enquire about:`,
    `- Product: ${product.name}`,
  ];
  if (variant) {
    lines.push(`- Colour: ${variant.colorName}`);
  }
  lines.push(
    `- Listed price: ${formatUsd(product.price)} USD`,
    `- Quantity: ${quantity}`,
    `- Estimated subtotal: ${formatUsd(lineTotal)} USD`,
    `Please confirm availability, sizing, and next steps.`,
  );
  return lines.join('\n');
}

export function buildCartCheckoutMessage(
  items: CartItem[],
  customerName: string,
  orderNote: string,
): string {
  const lines = [
    `Hello Andile, I found ${BRAND_INFO.name} through your website.`,
    `I would like to place the following order enquiry:`,
  ];
  let subtotal = 0;

  items.forEach(({ product, variant, quantity }) => {
    const lineTotal = product.price * quantity;
    subtotal += lineTotal;
    const colourSuffix = variant ? ` (${variant.colorName})` : '';
    lines.push(
      `- ${quantity} × ${product.name}${colourSuffix} — ${formatUsd(product.price)} each (${formatUsd(lineTotal)} USD)`,
    );
  });

  if (subtotal > 0) {
    lines.push('');
    lines.push(`Estimated subtotal: ${formatUsd(subtotal)} USD`);
  }

  if (customerName.trim()) {
    lines.push(`Name: ${customerName.trim()}`);
  }
  if (orderNote.trim()) {
    lines.push(`Sizes / notes: ${orderNote.trim()}`);
  }

  lines.push('');
  lines.push('Please confirm stock, payment arrangements, and collection/delivery details.');
  return lines.join('\n');
}

export function buildCustomEnquiryMessage(details: {
  garmentType: string;
  styleApproach: string;
  washPreference: string;
  customerName: string;
  notes: string;
}): string {
  const lines = [
    `Hello Andile, I found ${BRAND_INFO.name} through your website.`,
    `I would like to discuss a custom denim project:`,
    `- Garment type: ${details.garmentType}`,
    `- Style approach: ${details.styleApproach}`,
    `- Preferred wash: ${details.washPreference}`,
  ];
  if (details.customerName.trim()) {
    lines.push(`- Name: ${details.customerName.trim()}`);
  }
  if (details.notes.trim()) {
    lines.push(`- Details & sizing notes: ${details.notes.trim()}`);
  }
  lines.push('', 'Please let me know what options are possible and how we can proceed.');
  return lines.join('\n');
}

export function buildContactMessage(name: string, subject: string, message: string): string {
  return [
    `Hello Andile, I found ${BRAND_INFO.name} through your website.`,
    name.trim() ? `From: ${name.trim()}` : '',
    subject.trim() ? `Topic: ${subject.trim()}` : '',
    '',
    message.trim() || 'I would like to enquire about your denim products.',
  ]
    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
    .join('\n');
}
