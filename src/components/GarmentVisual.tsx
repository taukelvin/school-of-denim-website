import { memo, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildGallerySlides,
  type GallerySlide,
  type Product,
  type ProductVariant,
} from '../data/catalogue';

interface GarmentVisualProps {
  product: Product;
  variant?: ProductVariant;
  className?: string;
  priority?: boolean;
}

/**
 * Renders a single real product photograph (used in thumbnails such as the shopping bag
 * and single-colour product cards). Zero pattern plates, sketches, or mockups.
 */
export const GarmentVisual = memo(function GarmentVisual({
  product,
  variant,
  className = '',
  priority = false,
}: GarmentVisualProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const imageUrl = variant?.imageUrl ?? product.imageUrl;
  const imageAlt = variant?.imageAlt ?? product.imageAlt;
  const imageClassName = variant?.imageClassName ?? product.imageClassName ?? 'object-center';
  const isFullFrame = Boolean(product.preserveFullFrame);
  const frameBg =
    isFullFrame && imageClassName.includes('bg-canvas') ? 'bg-canvas' : 'bg-surface-subtle';

  if (failedUrl === imageUrl) {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center p-6 text-center bg-surface-subtle text-ink-muted ${className}`}
        role="img"
        aria-label={imageAlt}
      >
        <span className="text-xs leading-relaxed">
          {product.name}
          {variant ? ` — ${variant.colorName}` : ''}
        </span>
      </div>
    );
  }

  const fitClass = isFullFrame ? 'object-contain' : 'object-cover';

  return (
    <div className={`relative w-full h-full overflow-hidden ${frameBg} ${className}`}>
      <img
        src={imageUrl}
        alt={imageAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setFailedUrl(imageUrl)}
        className={`w-full h-full ${fitClass} ${imageClassName}`}
      />
    </div>
  );
});

interface ProductGalleryProps {
  product: Product;
  variants: ProductVariant[];
  slides?: GallerySlide[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  /** Optional handler invoked strictly on deliberate tap/click (suppressed after swiping/scrolling). */
  onImageClick?: () => void;
  priority?: boolean;
  /** Compact mode slightly tightens controls for product cards; full mode enlarges controls for modal. */
  size?: 'card' | 'modal';
}

const AXIS_LOCK_THRESHOLD_PX = 8;
const SWIPE_CHANGE_THRESHOLD_PX = 40;
const HORIZONTAL_DOMINANCE_RATIO = 1.25;
const CLICK_SUPPRESS_AFTER_DRAG_MS = 400;

/**
 * Lightweight, non-blocking swipe carousel for colour variations and per-colour gallery photos:
 * - Uses `touch-action: pan-y` so vertical page scrolling on Android & iOS ALWAYS runs natively
 *   with zero JavaScript `preventDefault()` and zero nested scroll container capture.
 * - Detects gesture axis (horizontal vs vertical) and updates track transform directly on the
 *   DOM node during drag to avoid React re-renders and freezing during rapid swipes.
 * - Suppresses click events after any drag/swipe so swiping never accidentally opens details;
 *   only deliberate taps/clicks invoke `onImageClick`.
 * - Lazy-mounts off-screen images so galleries are not fetched all at once.
 */
export const ProductGallery = memo(function ProductGallery({
  product,
  variants,
  slides: providedSlides,
  activeIndex,
  onSelectIndex,
  onImageClick,
  priority = false,
  size = 'card',
}: ProductGalleryProps) {
  const slides = useMemo(
    () => providedSlides ?? buildGallerySlides(variants),
    [providedSlides, variants],
  );
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lastDragEndRef = useRef(0);
  const gestureRef = useRef<{
    startX: number;
    startY: number;
    lastDx: number;
    didDrag: boolean;
    axis: 'idle' | 'pending' | 'horizontal' | 'vertical';
  }>({ startX: 0, startY: 0, lastDx: 0, didDrag: false, axis: 'idle' });

  // Track which slide indices have been visited/preloaded so images load lazily on demand
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));

  const count = slides.length;
  const safeIndex = Math.max(0, Math.min(count - 1, activeIndex));
  const currentSlide = slides[safeIndex];
  const currentVariant = currentSlide.variant;
  const isFullFrame = Boolean(product.preserveFullFrame);
  const fitClass = isFullFrame ? 'object-contain' : 'object-cover';

  const markSlideReady = (idx: number) => {
    const wrapped = (idx + count) % count;
    const prev = (wrapped - 1 + count) % count;
    const next = (wrapped + 1) % count;
    setLoadedSlides((old) => {
      if (old.has(wrapped) && old.has(prev) && old.has(next)) return old;
      const updated = new Set(old);
      updated.add(wrapped);
      updated.add(prev);
      updated.add(next);
      return updated;
    });
  };

  const selectSlide = (nextIdx: number) => {
    const wrapped = ((nextIdx % count) + count) % count;
    markSlideReady(wrapped);
    onSelectIndex(wrapped);
  };

  const applyTrackTransform = (offsetPx: number, animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = animate ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    track.style.transform = `translate3d(calc(-${safeIndex * 100}% + ${offsetPx}px), 0, 0)`;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    gestureRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      lastDx: 0,
      didDrag: false,
      axis: 'pending',
    };
    markSlideReady(safeIndex);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (g.axis === 'idle' || g.axis === 'vertical' || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - g.startX;
    const dy = touch.clientY - g.startY;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (absDx > 6 || absDy > 6) {
      g.didDrag = true;
    }

    if (g.axis === 'pending') {
      if (absDx < AXIS_LOCK_THRESHOLD_PX && absDy < AXIS_LOCK_THRESHOLD_PX) {
        return;
      }
      if (absDx > absDy * HORIZONTAL_DOMINANCE_RATIO) {
        g.axis = 'horizontal';
      } else {
        // Predominantly vertical — surrender completely to native browser vertical scrolling
        g.axis = 'vertical';
        return;
      }
    }

    // Gentle edge resistance on first/last slide while dragging
    const atStartEdge = safeIndex === 0 && dx > 0;
    const atEndEdge = safeIndex === count - 1 && dx < 0;
    const dampedDx = atStartEdge || atEndEdge ? dx * 0.32 : dx;
    g.lastDx = dx;
    applyTrackTransform(dampedDx, false);
  };

  const finishTouch = () => {
    const g = gestureRef.current;
    if (g.didDrag || g.axis === 'horizontal' || g.axis === 'vertical') {
      lastDragEndRef.current = Date.now();
    }
    if (g.axis === 'horizontal') {
      const dx = g.lastDx;
      if (dx <= -SWIPE_CHANGE_THRESHOLD_PX && safeIndex < count - 1) {
        const nextIdx = safeIndex + 1;
        markSlideReady(nextIdx);
        onSelectIndex(nextIdx);
        const track = trackRef.current;
        if (track) {
          track.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = `translate3d(-${nextIdx * 100}%, 0, 0)`;
        }
      } else if (dx >= SWIPE_CHANGE_THRESHOLD_PX && safeIndex > 0) {
        const prevIdx = safeIndex - 1;
        markSlideReady(prevIdx);
        onSelectIndex(prevIdx);
        const track = trackRef.current;
        if (track) {
          track.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = `translate3d(-${prevIdx * 100}%, 0, 0)`;
        }
      } else {
        applyTrackTransform(0, true);
      }
    }
    gestureRef.current = { startX: 0, startY: 0, lastDx: 0, didDrag: false, axis: 'idle' };
  };

  const handleTrackClick = () => {
    if (!onImageClick) return;
    if (gestureRef.current.didDrag) return;
    if (Date.now() - lastDragEndRef.current < CLICK_SUPPRESS_AFTER_DRAG_MS) return;
    onImageClick();
  };

  const arrowSize = size === 'modal' ? 'w-10 h-10' : 'w-8 h-8';
  const arrowIcon = size === 'modal' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none touch-pan-y"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${product.name} colour gallery`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={finishTouch}
      onTouchCancel={finishTouch}
    >
      {/* GPU-accelerated transform slide track (zero scroll trapping; deliberate tap/click opens details) */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        onKeyDown={
          onImageClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onImageClick();
                }
              }
            : undefined
        }
        role={onImageClick ? 'button' : undefined}
        tabIndex={onImageClick ? 0 : undefined}
        aria-label={onImageClick ? `View details for ${product.name} in ${currentVariant.colorName}` : undefined}
        className={`flex w-full h-full transition-transform duration-300 ease-out will-change-transform ${
          onImageClick ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-seafoam-ink' : ''
        }`}
        style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
      >
        {slides.map((slide, idx) => {
          const slideCls = slide.imageClassName ?? product.imageClassName ?? 'object-center';
          const slideBg =
            isFullFrame && slideCls.includes('bg-canvas') ? 'bg-canvas' : 'bg-surface-subtle';
          const shouldRenderImg = idx === safeIndex || loadedSlides.has(idx);

          return (
            <div
              key={slide.key}
              className={`w-full h-full shrink-0 overflow-hidden ${slideBg}`}
              aria-hidden={idx !== safeIndex}
            >
              {shouldRenderImg ? (
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  loading={priority && idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${fitClass} pointer-events-none ${slideCls}`}
                />
              ) : (
                <div className="w-full h-full" aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      {/* Subtle active colour (+ photo index when a colour has supporting views) */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 bg-canvas/92 border border-hairline text-[11px] font-medium text-soft-black">
        <span
          className="w-2.5 h-2.5 rounded-full border border-soft-black/20 shrink-0"
          style={{ backgroundColor: currentVariant.swatchHex }}
          aria-hidden="true"
        />
        <span>{currentVariant.colorName}</span>
        {currentSlide.totalForVariant > 1 && (
          <span className="font-mono text-[10px] text-ink-muted tabular-nums">
            {currentSlide.photoIndex + 1}/{currentSlide.totalForVariant}
          </span>
        )}
      </div>

      {/* Desktop prev/next navigation arrows (always visible on md+ screens) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          selectSlide(safeIndex - 1);
        }}
        aria-label={`Previous ${product.name} photo`}
        className={`hidden md:inline-flex items-center justify-center ${arrowSize} rounded-full bg-canvas/95 hover:bg-seafoam text-soft-black border border-hairline shadow-sm absolute left-2.5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-seafoam-ink`}
      >
        <ChevronLeft className={arrowIcon} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          selectSlide(safeIndex + 1);
        }}
        aria-label={`Next ${product.name} photo`}
        className={`hidden md:inline-flex items-center justify-center ${arrowSize} rounded-full bg-canvas/95 hover:bg-seafoam text-soft-black border border-hairline shadow-sm absolute right-2.5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-seafoam-ink`}
      >
        <ChevronRight className={arrowIcon} aria-hidden="true" />
      </button>

      {/* Slide position dots */}
      <div
        className="absolute bottom-2.5 inset-x-0 z-10 flex items-center justify-center gap-1.5"
        aria-label="Gallery slide indicators"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          const label =
            slide.totalForVariant > 1
              ? `Show ${slide.variant.colorName} photo ${slide.photoIndex + 1}`
              : `Show ${slide.variant.colorName}`;
          return (
            <button
              key={slide.key}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectSlide(idx);
              }}
              aria-label={label}
              aria-current={isActive ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all cursor-pointer border border-soft-black/15 ${
                isActive ? 'w-5 bg-seafoam border-seafoam-ink/30' : 'w-1.5 bg-canvas/85 hover:bg-canvas'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
});
