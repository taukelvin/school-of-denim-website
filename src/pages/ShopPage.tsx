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

  const handleCategoryChange = (cat: 'All' | ProductCategory) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const pricedCount = filteredProducts.filter((p) => !p.isEnquiryOnly).length;
  const enquiryCount = filteredProducts.filter((p) => p.isEnquiryOnly).length;

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      {/* Page header */}
      <div className="pb-8 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-seafoam-ink mb-2">Shop catalogue · USD</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.02em] text-soft-black">
            The Collection
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-ink-muted max-w-xl">
            Browse the verified School of Denim catalogue alongside custom-order jacket and shirt categories. All orders are confirmed directly through WhatsApp.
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
              placeholder="Search jeans, jorts..."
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
      </p>

      {/* Product Grid */}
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
              handleCategoryChange('All');
            }}
            className="h-10 px-5 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {filteredProducts.map((product) => (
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

      {/* Clear Ordering Note */}
      <div className="mt-14 pt-8 border-t border-hairline text-xs leading-relaxed text-ink-muted max-w-2xl">
        <p>
          All prices are listed in USD matching the School of Denim WhatsApp Business catalogue. Denim jackets and denim shirts are offered as custom-order enquiries with no fixed listed price. Payment arrangements and availability are confirmed directly on WhatsApp.
        </p>
      </div>
    </div>
  );
}
