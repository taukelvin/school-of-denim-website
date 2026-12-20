import { Plus } from 'lucide-react';
import type { Product } from '../data/catalogue';
import { GarmentVisual } from './GarmentVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onWhatsApp: (product: Product) => void;
  priority?: boolean;
}

export function ProductCard({
  product,
  onView,
  onAddToBag,
  onWhatsApp,
  priority = false,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-canvas border border-hairline hover:border-seafoam transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(23,28,27,0.06)]">
      {/* Uniform 3:4 portrait visual */}
      <button
        type="button"
        onClick={() => onView(product)}
        aria-label={`View ${product.name}`}
        className="relative block w-full aspect-[3/4] overflow-hidden bg-surface-subtle text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-seafoam-ink"
      >
        <GarmentVisual product={product} priority={priority} />
        {product.isComingSoon && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-canvas bg-soft-black">
            {product.statusLabel ?? 'Coming Soon'}
          </span>
        )}
      </button>

      {/* Clean unboxed editorial metadata + aligned price baseline */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-ink-muted mb-1">
              <span>{product.silhouette ?? product.category}</span>
              {product.isComingSoon ? (
                <>
                  <span className="mx-1.5 text-seafoam-ink" aria-hidden="true">·</span>
                  <span>Reference</span>
                </>
              ) : (
                product.isEnquiryOnly && (
                  <>
                    <span className="mx-1.5 text-seafoam-ink" aria-hidden="true">·</span>
                    <span>Custom order</span>
                  </>
                )
              )}
            </p>
            <h3 className="font-sans text-[15px] sm:text-base font-semibold text-soft-black leading-snug tracking-[0.005em]">
              <button
                type="button"
                onClick={() => onView(product)}
                className="text-left hover:text-seafoam-ink transition-colors cursor-pointer"
              >
                {product.name}
              </button>
            </h3>
          </div>

          <p className="font-mono text-[14px] sm:text-[15px] tabular-nums text-soft-black shrink-0 pt-0.5">
            {product.isComingSoon ? (
              <span className="font-sans text-xs font-medium text-ink-muted">Unavailable</span>
            ) : product.isEnquiryOnly ? (
              <span className="font-sans text-xs font-medium text-seafoam-ink">Enquiry</span>
            ) : (
              product.priceLabel
            )}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-3 border-t border-hairline flex items-center gap-2">
          {!product.isEnquiryOnly && !product.isComingSoon ? (
            <button
              type="button"
              onClick={() => onAddToBag(product)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-black"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onView(product)}
              className="flex-1 inline-flex items-center justify-center h-10 px-3 text-xs font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-black"
            >
              View Details
            </button>
          )}

          <button
            type="button"
            onClick={() => onWhatsApp(product)}
            aria-label={
              product.isComingSoon
                ? `Ask about upcoming design ${product.name} on WhatsApp`
                : `Order or enquire about ${product.name} on WhatsApp`
            }
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 text-xs font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>{product.isComingSoon ? 'Enquire' : 'WhatsApp'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
