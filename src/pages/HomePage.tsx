import { ArrowRight, Phone } from 'lucide-react';
import { BRAND_INFO, EDITORIAL_IMAGES } from '../config/brand';
import { CATALOGUE_PRODUCTS, type Product, type ProductCategory } from '../data/catalogue';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute, category?: 'All' | ProductCategory) => void;
  onViewProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onWhatsAppProduct: (product: Product) => void;
  onGeneralWhatsApp: () => void;
}

const CATEGORY_LINKS: Array<{ category: ProductCategory; label: string; note: string }> = [
  { category: 'Jeans', label: 'Jeans', note: 'From $10 · Wide, classic & patchwork' },
  { category: 'Jorts', label: 'Jorts', note: 'From $12 · Baggy & reconstructed' },
  { category: 'Sets', label: '2 Piece Denim', note: '$40 · Coordinated tops & bottoms' },
  { category: 'Jackets', label: 'Denim Jackets', note: 'Custom order · Price on enquiry' },
  { category: 'Shirts', label: 'Denim Shirts', note: 'Custom order · Price on enquiry' },
];

export function HomePage({
  onNavigate,
  onViewProduct,
  onAddToBag,
  onWhatsAppProduct,
  onGeneralWhatsApp,
}: HomePageProps) {
  const featured = CATALOGUE_PRODUCTS.filter((item) => item.featured);

  return (
    <div className="flex flex-col">
      {/* 1. Full-Width Dark Editorial Hero */}
      <section className="relative w-full min-h-[76svh] sm:min-h-[82svh] flex items-end overflow-hidden bg-[#090B0D]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={EDITORIAL_IMAGES.hero}
            alt="Two adults photographed from the neck down wearing a reconstructed patchwork denim jacket with indigo jeans and a black contrast-stitched two-piece denim outfit against dark architectural concrete"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_92%] scale-[1.14] origin-bottom"
          />
          {/* Measured dark scrim guaranteeing >= 4.5:1 contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#090B0D] via-[#090B0D]/55 to-[#090B0D]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16 lg:pb-20 pt-28">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm text-[#C7CDD3] mb-3 tracking-[0.04em]">
              <span>{BRAND_INFO.location}</span>
              <span className="mx-2 text-[#5C7FA3]" aria-hidden="true">·</span>
              <span>Independent denim label</span>
            </p>
            <h1 className="font-display text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[0.02em] text-white [text-wrap:balance]">
              Built from denim. Cut for individuality.
            </h1>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D2D7DC] max-w-xl">
              Original jeans, jorts, patchwork garments, two-piece sets, and custom denim reconstruction designed and tailored by Andile Khumalo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop', 'All')}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold text-[#090B0D] bg-white hover:bg-[#E5E8EC] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('custom')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium text-white bg-[#090B0D]/60 hover:bg-[#171A1D] border border-white/25 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Custom Denim</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Grid */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
          <div>
            <p className="text-xs text-[#89ABC9] mb-2">Featured selection</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-white">
              Signature Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'All')}
            className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#89ABC9] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View full catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {featured.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 2}
              onView={onViewProduct}
              onAddToBag={onAddToBag}
              onWhatsApp={onWhatsAppProduct}
            />
          ))}
        </div>

        {/* Clean Category Navigation Strip */}
        <div className="mt-14 pt-10 border-t border-white/[0.08]">
          <p className="text-xs text-[#A5A5A5] mb-5">Browse by category</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {CATEGORY_LINKS.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => onNavigate('shop', item.category)}
                className="group text-left p-5 bg-[#111417] hover:bg-[#171A1D] border border-white/[0.07] hover:border-white/[0.20] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-medium tracking-[0.02em] text-white group-hover:text-[#89ABC9] transition-colors">
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#A5A5A5] group-hover:text-white transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs text-[#A5A5A5]">{item.note}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Craft, Custom Denim & Founder Story Split */}
      <section className="w-full bg-[#111417] border-y border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[540px] overflow-hidden bg-[#171A1D]">
            <img
              src={EDITORIAL_IMAGES.atelier}
              alt="Tailor hands guiding raw indigo denim under a sewing machine needle alongside shears and brass rivets on a workshop table"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[22%_85%] scale-[1.14] origin-bottom-left"
            />
          </div>

          <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-14 sm:py-18 lg:py-20">
            <p className="text-xs text-[#89ABC9] mb-3">Our story &amp; craft</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-[0.02em] text-white [text-wrap:balance]">
              From thrifted denim in April 2024 to original tailoring.
            </h2>
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#C7CDD3] max-w-lg">
              School of Denim started when founder {BRAND_INFO.founder} began thrifting and reselling jeans in Bulawayo. Passion grew into customising pieces, and in October 2025 a sewing machine opened the door to constructing denim clothing from the ground up.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5] max-w-lg">
              Today every garment reflects creativity, craftsmanship, faith, and commitment — built for anyone who wants clothing with character.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-[#090B0D] bg-white hover:bg-[#E5E8EC] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Read Our Story</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('custom')}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-transparent hover:bg-[#171A1D] border border-white/[0.18] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Enquire About Custom Work</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Focused WhatsApp Ordering CTA */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
        <div className="p-8 sm:p-12 lg:p-14 bg-[#171A1D] border border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs text-[#89ABC9] mb-2">Direct ordering</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-white [text-wrap:balance]">
              Ready to order or request a custom piece?
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A5A5A5]">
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
              className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium text-white bg-transparent hover:bg-[#23272C] border border-white/[0.15] rounded-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
              <span>Call {BRAND_INFO.officialPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
