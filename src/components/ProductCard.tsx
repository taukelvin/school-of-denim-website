import { memo, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { buildGallerySlides, type Product, type ProductVariant } from '../data/catalogue';
import { GarmentVisual, ProductGallery } from './GarmentVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  onView: (product: Product, variant?: ProductVariant) => void;
  onAddToBag: (product: Product, variant?: ProductVariant) => void;
  onWhatsApp: (product: Product, variant?: ProductVariant) => void;
  priority?: boolean;
}

export const ProductCard = memo(function ProductCard({
  product,
  onView,
  onAddToBag,
  onWhatsApp,
  priority = false,
}: ProductCardProps) {
  const variants = product.variants ?? [];
  const hasVariants = variants.length > 1;
  const slides = useMemo(() => buildGallerySlides(variants), [variants]);
  const [slideIndex, setSlideIndex] = useState(0);
  const safeSlideIndex = slides.length > 0 ? Math.min(slideIndex, slides.length - 1) : 0;
  const selectedVariant = slides[safeSlideIndex]?.variant ?? variants[0];

  const handleSelectVariant = (variantId: string) => {
    const firstSlideIdx = slides.findIndex((slide) => slide.variant.id === variantId);
    if (firstSlideIdx >= 0) setSlideIndex(firstSlideIdx);
  };

  return (
    <article className="flex flex-col bg-canvas border border-hairline hover:border-seafoam transition-colors duration-200">
      {/* Uniform 3:4 portrait visual — deliberate click/tap opens details; swiping/scrolling never does */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-surface-subtle">
        {slides.length > 1 ? (
          <ProductGallery
            product={product}
            variants={variants}
            slides={slides}
            activeIndex={safeSlideIndex}
            onSelectIndex={setSlideIndex}
            onImageClick={() => onView(product, selectedVariant)}
            priority={priority}
            size="card"
          />
        ) : (
          <button
            type="button"
            onClick={() => onView(product, selectedVariant)}
            aria-label={`View details for ${product.name}`}
            className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-seafoam-ink"
          >
            <GarmentVisual product={product} variant={selectedVariant} priority={priority} />
          </button>
        )}
      </div>

      {/* Clean editorial metadata + aligned price baseline (name & price never shift per colour) */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-ink-muted mb-1">
              <span>{product.silhouette ?? product.category}</span>
              {hasVariants && (
                <>
                  <span className="mx-1.5 text-seafoam-ink" aria-hidden="true">·</span>
                  <span>{variants.length} colours</span>
                </>
              )}
            </p>
            <h3 className="font-sans text-[15px] sm:text-base font-semibold text-soft-black leading-snug tracking-[0.005em]">
              <button
                type="button"
                onClick={() => onView(product, selectedVariant)}
                className="text-left hover:text-seafoam-ink transition-colors cursor-pointer"
              >
                {product.name}
              </button>
            </h3>
          </div>

          <p className="font-mono text-[14px] sm:text-[15px] tabular-nums text-soft-black shrink-0 pt-0.5">
            {product.priceLabel}
          </p>
        </div>

        {/* Selectable colour swatches for grouped designs */}
        {hasVariants && selectedVariant && (
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div
              className="flex items-center gap-2"
              role="radiogroup"
              aria-label={`Select ${product.name} colour`}
            >
              {variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={variant.colorName}
                    title={variant.colorName}
                    onClick={() => handleSelectVariant(variant.id)}
                    className={`w-6 h-6 rounded-full p-0.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seafoam-ink ${
                      isSelected
                        ? 'ring-2 ring-seafoam-ink ring-offset-1 ring-offset-canvas'
                        : 'ring-1 ring-hairline hover:ring-soft-black/50'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-soft-black/15"
                      style={{ backgroundColor: variant.swatchHex }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-ink-body truncate">
              {selectedVariant.colorName}
            </span>
          </div>
        )}

        {/* Clear View Details link separated cleanly from image swiping */}
        <button
          type="button"
          onClick={() => onView(product, selectedVariant)}
          className="self-start text-xs font-medium text-seafoam-ink hover:text-soft-black underline underline-offset-4 decoration-hairline hover:decoration-soft-black transition-colors cursor-pointer"
        >
          View Details
        </button>

        {/* Actions wired strictly to the currently selected colour */}
        <div className="mt-auto pt-3 border-t border-hairline flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddToBag(product, selectedVariant)}
            aria-label={
              selectedVariant
                ? `Add ${product.name} in ${selectedVariant.colorName} to bag`
                : `Add ${product.name} to bag`
            }
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-black"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add to Bag</span>
          </button>

          <button
            type="button"
            onClick={() => onWhatsApp(product, selectedVariant)}
            aria-label={
              selectedVariant
                ? `Order or enquire about ${product.name} in ${selectedVariant.colorName} on WhatsApp`
                : `Order or enquire about ${product.name} on WhatsApp`
            }
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 text-xs font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </article>
  );
});
