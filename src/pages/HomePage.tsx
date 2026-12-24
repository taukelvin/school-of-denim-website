import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_INFO, EDITORIAL_IMAGES } from '../config/brand';
import {
  CATALOGUE_PRODUCTS,
  type Product,
  type ProductCategory,
  type ProductVariant,
} from '../data/catalogue';
import { ProductCard } from '../components/ProductCard';
import { LookbookVideoSection } from '../components/LookbookVideoSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { APP_ROUTES } from '../components/Navbar';

interface HomePageProps {
  onViewProduct: (product: Product, variant?: ProductVariant) => void;
  onAddToBag: (product: Product, variant?: ProductVariant) => void;
  onWhatsAppProduct: (product: Product, variant?: ProductVariant) => void;
  onGeneralWhatsApp: () => void;
}

const CATEGORY_LINKS: Array<{ category: ProductCategory; label: string; note: string }> = [
  { category: 'Jeans', label: 'Jeans', note: '$15 · Wide-leg cargo · 4 colours' },
  { category: 'Jorts', label: 'Jorts', note: '$15 · Wide-leg cargo · 4 colours' },
  { category: 'Cargo Denim', label: 'Cargo Denim', note: '$15 · Jeans & jorts · 4 colours' },
  { category: 'Jackets', label: 'Jackets', note: '$20 · Denim jacket · 2 colours' },
];

export function HomePage({
  onViewProduct,
  onAddToBag,
  onWhatsAppProduct,
  onGeneralWhatsApp,
}: HomePageProps) {
  const featured = CATALOGUE_PRODUCTS.filter((item) => item.featured);

  return (
    <div className="flex flex-col">
      {/* 1. Full-Width Dark Editorial Hero */}
      <section className="relative w-full min-h-[76svh] sm:min-h-[82svh] flex items-end overflow-hidden bg-soft-black">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={EDITORIAL_IMAGES.hero}
            alt="Two adults photographed from the neck down wearing a reconstructed patchwork denim jacket with indigo jeans and a black contrast-stitched two-piece denim outfit against dark architectural concrete"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_92%] scale-[1.14] origin-bottom"
          />
          {/* Uniform dark scrim guaranteeing >= 4.5:1 contrast over campaign photo */}
          <div
            className="absolute inset-0 bg-soft-black/60"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16 lg:pb-20 pt-28">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm text-canvas/90 mb-3 tracking-[0.04em]">
              <span>{BRAND_INFO.location}</span>
              <span className="mx-2 text-seafoam" aria-hidden="true">·</span>
              <span>Independent denim label</span>
            </p>
            <h1 className="font-display text-[clamp(2.85rem,8vw,6rem)] font-semibold leading-[0.94] tracking-[0.02em] text-canvas [text-wrap:balance]">
              {BRAND_INFO.name}
            </h1>
            <p className="mt-3 font-display text-[clamp(1.4rem,2.8vw,2.25rem)] font-medium leading-[1.12] tracking-[0.02em] text-canvas/90 [text-wrap:balance]">
              Built from denim. Cut for individuality.
            </p>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-canvas/90 max-w-xl">
              Original jeans, jorts, patchwork garments, two-piece sets, and custom denim reconstruction designed and tailored by Andile Khumalo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={APP_ROUTES.catalogue}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to={APP_ROUTES.custom}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium text-canvas bg-soft-black/45 hover:bg-soft-black/70 border border-canvas/50 rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Custom Denim</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Lookbook Video Section */}
      <LookbookVideoSection />

      {/* 3. Featured Collection Grid */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22 bg-canvas">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <p className="text-xs font-medium text-seafoam-ink mb-2">Featured selection</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-soft-black">
              Signature Pieces
            </h2>
          </div>
          <Link
            to={APP_ROUTES.catalogue}
            className="inline-flex items-center gap-2 text-sm font-medium text-soft-black hover:text-seafoam-ink transition-colors self-start sm:self-auto"
          >
            <span>View full catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {featured.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
              onView={onViewProduct}
              onAddToBag={onAddToBag}
              onWhatsApp={onWhatsAppProduct}
            />
          ))}
        </div>

        {/* Clean Category Navigation Strip */}
        <div className="mt-14 pt-10 border-t border-hairline">
          <p className="text-xs font-medium text-ink-muted mb-5">Browse by category</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {CATEGORY_LINKS.map((item) => (
              <Link
                key={item.category}
                to={`${APP_ROUTES.catalogue}?category=${encodeURIComponent(item.category)}`}
                className="group text-left p-5 bg-canvas hover:bg-seafoam-tint border border-hairline hover:border-seafoam transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-medium tracking-[0.02em] text-soft-black group-hover:text-seafoam-ink transition-colors">
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-seafoam-ink transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs text-ink-muted">{item.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Craft, Custom Denim & Founder Story Split */}
      <section className="w-full bg-surface-subtle border-y border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-18 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[480px] aspect-[3/4] overflow-hidden bg-surface-subtle border border-hairline">
                <img
                  src="/assets/aistudio/IMG-20261223-WA0007_a1cd7391.jpg"
                  alt="Andile Khumalo standing front-facing wearing the blue denim two-piece outfit with short-sleeve boxy shirt and wide-leg trousers"
                  width={1920}
                  height={2560}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-seafoam-ink mb-3">Our story &amp; craft</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-[0.02em] text-soft-black [text-wrap:balance]">
                From thrifted denim in April 2024 to original tailoring.
              </h2>
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink-body max-w-lg">
                School of Denim started when founder {BRAND_INFO.founder} began thrifting and reselling jeans in Bulawayo. Passion grew into customising pieces, and in October 2025 a sewing machine opened the door to constructing denim clothing from the ground up.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted max-w-lg">
                Today every garment reflects creativity, craftsmanship, faith, and commitment — built for anyone who wants clothing with character.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={APP_ROUTES.story}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>Read Our Story</span>
                </Link>
                <Link
                  to={APP_ROUTES.custom}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-soft-black bg-canvas hover:bg-seafoam-tint border border-soft-black/25 rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>Enquire About Custom Work</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Focused WhatsApp Ordering CTA */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22 bg-canvas">
        <div className="p-8 sm:p-12 lg:p-14 bg-canvas border border-hairline border-l-4 border-l-seafoam flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-seafoam-ink mb-2">Direct ordering</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-soft-black [text-wrap:balance]">
              Ready to order or request a custom piece?
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
              All orders, sizing checks, custom denim discussions, and payment arrangements are confirmed directly with {BRAND_INFO.name} via WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onGeneralWhatsApp}
              className="inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </button>
            <a
              href={BRAND_INFO.officialPhoneHref}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium text-soft-black bg-canvas hover:bg-seafoam-tint border border-hairline rounded-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-seafoam-ink" aria-hidden="true" />
              <span>Call {BRAND_INFO.officialPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
