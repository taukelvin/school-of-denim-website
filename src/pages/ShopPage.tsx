import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  CATALOGUE_PRODUCTS,
  CATEGORY_FILTERS,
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

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesCargoSub =
        item.category !== 'Cargo Denim' ||
        cargoFilter === 'All' ||
        item.silhouette === cargoFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.wash?.toLowerCase().includes(query) ?? false) ||
        (item.silhouette?.toLowerCase().includes(query) ?? false) ||
        item.summary.toLowerCase().includes(query);
      return matchesCat && matchesCargoSub && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return list;
  }, [activeCategory, cargoFilter, searchQuery, sortBy]);

  const coreProducts = useMemo(
    () => filteredProducts.filter((p) => p.category !== 'Cargo Denim'),
    [filteredProducts],
  );
  const cargoProducts = useMemo(
    () => filteredProducts.filter((p) => p.category === 'Cargo Denim'),
    [filteredProducts],
  );

  const pricedCount = filteredProducts.filter((p) => !p.isEnquiryOnly && !p.isComingSoon).length;
  const enquiryCount = filteredProducts.filter((p) => p.isEnquiryOnly && !p.isComingSoon).length;
  const comingSoonCount = filteredProducts.filter((p) => p.isComingSoon).length;

  const isAllView = activeCategory === 'All';
  const isCargoView = activeCategory === 'Cargo Denim';

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      {/* Page header */}
      <div className="pb-8 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-seafoam-ink mb-2">Shop catalogue · USD</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.02em] text-soft-black">
            {isCargoView ? 'Cargo Denim Collection' : 'The Collection'}
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-ink-muted max-w-xl">
            {isCargoView
              ? 'Wide-leg cargo jeans and jorts design references featuring stacked double flap cargo pockets, structured waistbands, and contrast stitching. Currently unavailable — coming soon.'
              : 'Browse the verified School of Denim catalogue, custom-order jacket and shirt categories, and the upcoming Cargo Denim reference collection.'}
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
        {/* Interactive segmented category filter buttons */}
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
            <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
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

      {/* Quiet count line */}
      <p className="text-xs text-ink-muted mb-6 font-mono tabular-nums">
        {filteredProducts.length} {filteredProducts.length === 1 ? 'listing' : 'listings'}
        {pricedCount > 0 ? ` · ${pricedCount} priced` : ''}
        {enquiryCount > 0 ? ` · ${enquiryCount} custom enquiry` : ''}
        {comingSoonCount > 0 ? ` · ${comingSoonCount} coming soon` : ''}
      </p>

      {/* Product Grids */}
      {filteredProducts.length === 0 ? (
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
          {/* Verified core catalogue items */}
          {coreProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {coreProducts.map((product) => (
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

          {/* Dedicated Cargo Denim Collection section */}
          {(cargoProducts.length > 0 || isCargoView) && (
            <section
              id="cargo-denim"
              aria-labelledby="cargo-denim-heading"
              className={isAllView && coreProducts.length > 0 ? 'mt-16 pt-12 border-t border-hairline' : ''}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em] bg-soft-black text-canvas">
                      Coming Soon
                    </span>
                    <span className="text-xs font-medium text-seafoam-ink">
                      Design reference preview
                    </span>
                  </div>
                  <h2
                    id="cargo-denim-heading"
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-soft-black"
                  >
                    Cargo Denim
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    Wide-leg cargo jeans and jorts shared as design references across black, dark indigo, washed charcoal, and blue denim washes—preserving the structured waistband, buttoned coin flap, stacked double cargo pockets, and stitching proportions. Production status, sizes, and pricing are not yet confirmed.
                  </p>
                </div>

                {/* Silhouette sub-filter */}
                <div
                  className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 shrink-0"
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {cargoProducts.map((product) => (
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

      {/* Clear Ordering Note */}
      <div className="mt-14 pt-8 border-t border-hairline text-xs leading-relaxed text-ink-muted max-w-2xl space-y-2">
        <p>
          All listed prices are in USD matching the School of Denim WhatsApp Business catalogue. Denim jackets and denim shirts are offered as custom-order enquiries with no fixed listed price. Payment arrangements and availability are confirmed directly on WhatsApp.
        </p>
        <p>
          Cargo Denim items are displayed using supplied design reference images and remain marked Coming Soon / unavailable until production status, sizes, and pricing are confirmed.
        </p>
      </div>
    </div>
  );
}
