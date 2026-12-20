import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  CATALOGUE_PRODUCTS,
  CATEGORY_FILTERS,
  WHATSAPP_PRICE_GUIDE,
  type Product,
  type ProductCategory,
} from '../data/catalogue';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ShopPageProps {
  onViewProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onWhatsAppProduct: (product: Product) => void;
  onGeneralWhatsApp: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type CargoFilter = 'All' | 'Wide-Leg Jeans' | 'Wide-Leg Jorts';

function parseCategoryParam(value: string | null): 'All' | ProductCategory {
  if (!value) return 'All';
  const match = CATEGORY_FILTERS.find((cat) => cat.toLowerCase() === value.toLowerCase());
  return match ?? 'All';
}

export function ShopPage({
  onViewProduct,
  onAddToBag,
  onWhatsAppProduct,
  onGeneralWhatsApp,
}: ShopPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = parseCategoryParam(searchParams.get('category'));
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cargoFilter, setCargoFilter] = useState<CargoFilter>('All');

  const handleCategoryChange = (cat: 'All' | ProductCategory) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
    if (cat !== 'Cargo Denim') {
      setCargoFilter('All');
    }
  };

  const { activeProducts, comingSoonProducts } = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = CATALOGUE_PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.categories.includes(activeCategory);
      const matchesCargoSub =
        activeCategory !== 'Cargo Denim' ||
        cargoFilter === 'All' ||
        item.silhouette === cargoFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.categories.some((c) => c.toLowerCase().includes(query)) ||
        (item.wash?.toLowerCase().includes(query) ?? false) ||
        (item.silhouette?.toLowerCase().includes(query) ?? false) ||
        item.summary.toLowerCase().includes(query);
      return matchesCat && matchesCargoSub && matchesQuery;
    });

    const active = matches.filter((p) => !p.isComingSoon);
    const upcoming = matches.filter((p) => Boolean(p.isComingSoon));

    const sortedActive =
      sortBy === 'price-asc'
        ? [...active].sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
        : sortBy === 'price-desc'
          ? [...active].sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
          : active;

    return { activeProducts: sortedActive, comingSoonProducts: upcoming };
  }, [activeCategory, cargoFilter, searchQuery, sortBy]);

  const isCargoView = activeCategory === 'Cargo Denim';
  const totalMatches = activeProducts.length + comingSoonProducts.length;

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      {/* Page header */}
      <div className="pb-8 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-seafoam-ink mb-2">Shop catalogue · USD</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.02em] text-soft-black">
            {isCargoView ? 'Cargo Denim' : 'The Collection'}
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-ink-muted max-w-xl">
            {isCargoView
              ? 'Wide-leg double-pocket cargo jeans and jorts in black, dark indigo, and blue denim, plus our upcoming washed charcoal releases below.'
              : 'Shop photographed School of Denim jeans, jorts, wide-leg cargo denim, and two-piece sets priced in USD to match our WhatsApp Business catalogue.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onGeneralWhatsApp}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Ask about sizing</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category filter tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Filter by product category"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat)}
                className={`h-10 px-4 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-seafoam text-soft-black font-semibold'
                    : 'bg-canvas text-ink-muted hover:text-soft-black hover:bg-seafoam-tint border border-hairline'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jeans, jorts, cargo..."
              aria-label="Search catalogue"
              className="w-full h-10 pl-10 pr-9 bg-canvas border border-hairline focus:border-seafoam-ink focus:outline-none text-sm text-soft-black placeholder:text-ink-subtle rounded-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-soft-black cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="h-10 px-3.5 bg-canvas border border-hairline focus:border-seafoam-ink focus:outline-none text-sm text-soft-black rounded-sm cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Silhouette sub-filter when Cargo Denim is selected */}
      {isCargoView && (
        <div
          className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter Cargo Denim silhouette"
        >
          {(['All', 'Wide-Leg Jeans', 'Wide-Leg Jorts'] as CargoFilter[]).map((sub) => {
            const active = cargoFilter === sub;
            return (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCargoFilter(sub)}
                className={`h-9 px-3.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-soft-black text-canvas'
                    : 'bg-canvas text-ink-muted hover:text-soft-black border border-hairline'
                }`}
              >
                {sub === 'All' ? 'All Cargo' : sub}
              </button>
            );
          })}
        </div>
      )}

      {/* Accurate count line */}
      <p className="text-xs text-ink-muted mb-6 font-mono tabular-nums">
        {activeProducts.length} {activeProducts.length === 1 ? 'active product' : 'active products'}
        {comingSoonProducts.length > 0
          ? ` · ${comingSoonProducts.length} coming soon`
          : ''}
      </p>

      {/* Product Grids */}
      {totalMatches === 0 ? (
        <div className="py-20 text-center bg-canvas border border-hairline">
          <p className="text-base font-medium text-soft-black mb-2">No matching items found</p>
          <p className="text-sm text-ink-muted mb-6">
            Try another search term or switch back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCargoFilter('All');
              handleCategoryChange('All');
            }}
            className="h-10 px-5 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Active priced catalogue */}
          {activeProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {activeProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onView={onViewProduct}
                  onAddToBag={onAddToBag}
                  onWhatsApp={onWhatsAppProduct}
                />
              ))}
            </div>
          )}

          {/* Separate Coming Soon section (strictly <= 2 upcoming releases) */}
          {comingSoonProducts.length > 0 && (
            <section
              id="coming-soon"
              aria-labelledby="coming-soon-heading"
              className={
                activeProducts.length > 0 ? 'mt-16 pt-12 border-t border-hairline' : ''
              }
            >
              <div className="max-w-2xl mb-8">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em] bg-soft-black text-canvas">
                    Coming Soon
                  </span>
                  <span className="text-xs font-medium text-seafoam-ink">
                    Upcoming releases
                  </span>
                </div>
                <h2
                  id="coming-soon-heading"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-soft-black"
                >
                  Coming Soon
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Preview upcoming washed charcoal cargo releases. These pieces are not currently available for purchase — message us on WhatsApp to ask for release updates.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {comingSoonProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onView={onViewProduct}
                    onAddToBag={onAddToBag}
                    onWhatsApp={onWhatsAppProduct}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Original WhatsApp Business Price Guide */}
      <section
        aria-labelledby="whatsapp-price-guide-heading"
        className="mt-16 pt-10 border-t border-hairline"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-seafoam-ink mb-1.5">
              Official WhatsApp price guide
            </p>
            <h2
              id="whatsapp-price-guide-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-soft-black"
            >
              Standard Catalogue Prices (USD)
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">
              Every active price matches the School of Denim WhatsApp Business catalogue. Ask on WhatsApp for additional classic washes, patched women’s pieces, or custom denim requests.
            </p>
          </div>
          <button
            type="button"
            onClick={onGeneralWhatsApp}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 text-xs font-semibold text-soft-black bg-canvas hover:bg-seafoam-tint border border-hairline rounded-sm transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#1EBE5B]" />
            <span>Ask about availability</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-hairline bg-canvas">
          {WHATSAPP_PRICE_GUIDE.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 px-4 py-3 border-r border-b border-hairline"
            >
              <span className="text-xs sm:text-sm text-soft-black truncate">{item.name}</span>
              <span className="font-mono text-xs sm:text-sm tabular-nums text-seafoam-ink shrink-0">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Clear Ordering Note */}
      <div className="mt-10 pt-6 border-t border-hairline text-xs leading-relaxed text-ink-muted max-w-2xl space-y-2">
        <p>
          All active listings show verified USD selling prices aligned with the School of Denim WhatsApp Business catalogue. Sizing, availability, and payment arrangements are confirmed directly with Andile Khumalo on WhatsApp.
        </p>
        <p>
          Coming Soon items are displayed separately for preview only and cannot be added to the shopping bag until available for purchase.
        </p>
      </div>
    </div>
  );
}
