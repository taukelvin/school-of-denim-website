import { useState } from 'react';
import type { Product } from '../data/catalogue';

interface GarmentVisualProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

/**
 * Renders each garment's genuine product photograph.
 * - Full-frame utility/cutout shots (preserveFullFrame) use object-contain so waistbands,
 *   pocket stacks, stitching, and hems are never cropped on mobile or desktop.
 * - Editorial worn/flat-lay shots fill the 3:4 portrait container with object-cover.
 * Zero pattern plates, technical sketches, or garment illustrations are rendered.
 */
export function GarmentVisual({ product, className = '', priority = false }: GarmentVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const isFullFrame = Boolean(product.preserveFullFrame);
  const frameBg =
    isFullFrame && product.imageClassName?.includes('bg-canvas')
      ? 'bg-canvas'
      : 'bg-surface-subtle';

  if (imgFailed) {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center p-6 text-center bg-surface-subtle text-ink-muted ${className}`}
        role="img"
        aria-label={product.imageAlt}
      >
        <span className="text-xs leading-relaxed">
          {product.name}
        </span>
      </div>
    );
  }

  const fitClass = isFullFrame ? 'object-contain' : 'object-cover';

  return (
    <div className={`relative w-full h-full overflow-hidden ${frameBg} ${className}`}>
      <img
        src={product.imageUrl}
        alt={product.imageAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full ${fitClass} transition-transform duration-500 ease-out group-hover:scale-[1.03] ${product.imageClassName ?? 'object-center'}`}
      />
    </div>
  );
}
