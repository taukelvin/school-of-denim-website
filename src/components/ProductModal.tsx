import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import type { Product, ProductVariant } from '../data/catalogue';
import { formatUsd } from '../utils/whatsapp';
import { GarmentVisual, ProductGallery } from './GarmentVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductModalProps {
  product: Product | null;
  initialVariant?: ProductVariant;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number, variant?: ProductVariant) => void;
  onWhatsApp: (product: Product, quantity: number, variant?: ProductVariant) => void;
}

export function ProductModal({
  product,
  initialVariant,
  onClose,
  onAddToBag,
  onWhatsApp,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [variantIndex, setVariantIndex] = useState(0);

  useEffect(() => {
    setQuantity(1);
    if (!product?.variants?.length) {
      setVariantIndex(0);
      return;
    }
    const idx = initialVariant
      ? product.variants.findIndex((v) => v.id === initialVariant.id)
      : 0;
    setVariantIndex(idx >= 0 ? idx : 0);
  }, [product?.id, initialVariant?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const variants = product.variants ?? [];
  const hasVariants = variants.length > 1;
  const selectedVariant = hasVariants ? variants[variantIndex] : variants[0];
  const estimatedTotal = formatUsd(product.price * quantity);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-soft-black/65 backdrop-blur-sm p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-canvas border border-hairline shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 bg-canvas/95 hover:bg-seafoam text-soft-black border border-hairline rounded-sm cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-seafoam-ink"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Swipeable colour gallery or single photo */}
        <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[540px] bg-surface-subtle overflow-hidden">
          {hasVariants ? (
            <ProductGallery
              product={product}
              variants={variants}
              activeIndex={variantIndex}
              onSelectIndex={setVariantIndex}
              priority
              size="modal"
            />
          ) : (
            <GarmentVisual product={product} variant={selectedVariant} priority />
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="flex flex-col p-6 sm:p-8 gap-6 bg-canvas">
          <div>
            <p className="text-xs text-ink-muted mb-2">
              <span>School of Denim</span>
              <span className="mx-1.5 text-seafoam" aria-hidden="true">·</span>
              <span>{product.category}</span>
              {product.silhouette && (
                <>
                  <span className="mx-1.5 text-seafoam" aria-hidden="true">·</span>
                  <span>{product.silhouette}</span>
                </>
              )}
            </p>
            <h2
              id="product-modal-title"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-soft-black leading-tight"
            >
              {product.name}
            </h2>
            <p className="mt-3 font-mono text-xl tabular-nums text-soft-black">
              {product.priceLabel}{' '}
              <span className="font-sans text-xs text-ink-muted ml-1">USD</span>
            </p>
            {product.priceBasis && (
              <p className="mt-1 text-xs text-ink-muted">{product.priceBasis}</p>
            )}
          </div>

          {/* Interactive colour variation selector */}
          {hasVariants && selectedVariant && (
            <div className="border-t border-hairline pt-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-soft-black tracking-[0.04em]">
                  Colour
                </span>
                <span className="text-xs font-medium text-seafoam-ink">
                  {selectedVariant.colorName}
                </span>
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-label={`Select ${product.name} colour`}
              >
                {variants.map((variant, idx) => {
                  const isSelected = idx === variantIndex;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setVariantIndex(idx)}
                      className={`inline-flex items-center gap-2 h-9 px-3 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-seafoam-tint border-seafoam-ink text-soft-black font-semibold'
                          : 'bg-canvas border-hairline text-ink-muted hover:text-soft-black hover:border-soft-black/40'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-soft-black/20 shrink-0"
                        style={{ backgroundColor: variant.swatchHex }}
                        aria-hidden="true"
                      />
                      <span>{variant.colorName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <p className="text-sm sm:text-[15px] leading-relaxed text-ink-body">
            {product.summary}
          </p>

          <div className="border-t border-hairline pt-5">
            <h3 className="text-xs font-semibold text-soft-black mb-3 tracking-[0.04em]">
              Garment details
            </h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              {product.details.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-0.5 bg-seafoam shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-hairline pt-5 flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-ink-muted">Quantity</span>
            <div className="flex items-center border border-hairline rounded-sm bg-canvas">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex items-center justify-center w-10 h-10 text-soft-black hover:bg-seafoam-tint cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center font-mono text-sm tabular-nums text-soft-black">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex items-center justify-center w-10 h-10 text-soft-black hover:bg-seafoam-tint cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-auto space-y-3 pt-2">
            <button
              type="button"
              onClick={() => onWhatsApp(product, quantity, selectedVariant)}
              className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>
                Order on WhatsApp{selectedVariant ? ` (${selectedVariant.colorName})` : ''} · {estimatedTotal}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onAddToBag(product, quantity, selectedVariant);
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-soft-black" aria-hidden="true" />
              <span>
                Add {quantity > 1 ? `${quantity} ` : ''}to Bag{selectedVariant ? ` · ${selectedVariant.colorName}` : ''}
              </span>
            </button>

            <p className="text-xs leading-relaxed text-ink-muted pt-1">
              {product.audienceNote} Order confirmation and payment arrangements are handled directly with School of Denim through WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
