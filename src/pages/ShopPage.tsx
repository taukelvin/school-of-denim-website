import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  CATALOGUE_PRODUCTS,
  CATEGORY_FILTERS,
  PRIMARY_DEPARTMENT_LINKS,
  WHATSAPP_PRICE_GUIDE,
  type DepartmentFilter,
  type Product,
  type ProductCategory,
  type ProductVariant,
} from '../data/catalogue';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ShopPageProps {
  onViewProduct: (product: Product, variant?: ProductVariant) => void;
  onAddToBag: (product: Product, variant?: ProductVariant) => void;
  onWhatsAppProduct: (product: Product, variant?: ProductVariant) => void;
  onGeneralWhatsApp: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type CargoFilter = 'All' | 'Wide-Leg Jeans' | 'Wide-Leg Jorts';

function parseCategoryParam(value: string | null): 'All' | ProductCategory {
  if (!value) return 'All';
  const match = CATEGORY_FILTERS.find((cat) => cat.toLowerCase() === value.toLowerCase());
  return match ?? 'All';
}

function parseDepartmentParam(value: string | null): DepartmentFilter {
  if (!value) return 'All';
  const normalized = value.toLowerCase();
  if (normalized === 'men') return 'Men';
  if (normalized === 'women') return 'Women';
  return 'All';
}

export function ShopPage({
  onViewProduct,
  onAddToBag,
  onWhatsAppProduct,
  onGeneralWhatsApp,
}: ShopPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeDepartment = parseDepartmentParam(searchParams.get('collection'));
  const activeCategory = parseCategoryParam(searchParams.get('category'));
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cargoFilter, setCargoFilter] = useState<CargoFilter>('All');

  const handleDepartmentChange = (dept: DepartmentFilter) => {
    const next = new URLSearchParams(searchParams);
    if (dept === 'All') {
      next.delete('collection');
      next.delete('category');
      setCargoFilter('All');
      setSearchQuery('');
    } else {
      next.set('collection', dept.toLowerCase());
    }
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (cat: 'All' | ProductCategory) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
    if (cat !== 'Cargo Denim') {
      setCargoFilter('All');
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_PRODUCTS.filter((item) => {
      const matchesDept =
        activeDepartment === 'All' || item.departments.includes(activeDepartment);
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
        item.departments.some((d) => d.toLowerCase().includes(query)) ||
        (item.silhouette?.toLowerCase().includes(query) ?? false) ||
        (item.variants?.some((v) => v.colorName.toLowerCase().includes(query)) ?? false) ||
        item.summary.toLowerCase().includes(query);
      return matchesDept && matchesCat && matchesCargoSub && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeDepartment, activeCategory, cargoFilter, searchQuery, sortBy]);

  const totalColourOptions = useMemo(
    () =>
      filteredProducts.reduce(
        (sum, item) => sum + (item.variants?.length ? item.variants.length : 1),
        0,
      ),
    [filteredProducts],
  );

  const isCargoView = activeCategory === 'Cargo Denim';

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
              ? 'One listing per silhouette — swipe or pick a colour to compare Black, Washed Black, Charcoal, and Blue across our wide-leg double-pocket cargo jeans and jorts.'
              : 'Browse our photographed denim designs below. Each silhouette is listed once, with colour washes grouped in a swipeable gallery at one unified USD price aligned with our WhatsApp Business catalogue.'}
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

      {/* Primary Catalogue Navigation (MEN / WOMEN / ALL CLOTHING) — visually separate above CATEGORIES */}
      <nav
        aria-label="Primary catalogue navigation"
        className="w-full border-b border-hairline"
      >
        {PRIMARY_DEPARTMENT_LINKS.map((link, index) => {
          const isActive =
            link.value === 'All'
              ? activeDepartment === 'All' && activeCategory === 'All' && !searchQuery
              : activeDepartment === link.value;
          return (
            <button
              key={link.value}
              type="button"
              onClick={() => handleDepartmentChange(link.value)}
              aria-pressed={isActive}
              className={`group w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left uppercase tracking-[0.08em] text-sm sm:text-base transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-seafoam-ink ${
                index > 0 ? 'border-t border-hairline' : ''
              } ${
                isActive
                  ? 'bg-seafoam-tint text-soft-black font-semibold pl-4 pr-3 sm:pl-5 sm:pr-4 border-l-2 border-l-seafoam'
                  : 'text-soft-black font-medium px-1 sm:px-2 hover:bg-surface-subtle'
              }`}
            >
              <span>{link.label}</span>
              <ArrowRight
                className={`w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                  isActive ? 'text-seafoam-ink' : 'text-ink-muted group-hover:text-soft-black'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </nav>

      {/* Distinct CATEGORIES Section */}
      <div className="pt-8 pb-6 space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Categories
        </h2>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
              placeholder="Search jeans, jorts, charcoal..."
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
        {activeDepartment !== 'All' ? `${activeDepartment.toUpperCase()} · ` : ''}
        {filteredProducts.length} {filteredProducts.length === 1 ? 'design' : 'designs'}
        {totalColourOptions > filteredProducts.length
          ? ` · ${totalColourOptions} colour options`
          : ''}
      </p>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-canvas border border-hairline">
          <p className="text-base font-medium text-soft-black mb-2">No matching designs found</p>
          <p className="text-sm text-ink-muted mb-6">
            Try another search term or switch back to all clothing.
          </p>
          <button
            type="button"
            onClick={() => handleDepartmentChange('All')}
            className="h-10 px-5 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {filteredProducts.map((product, index) => (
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
              Every listed price matches the School of Denim WhatsApp Business catalogue. Ask on WhatsApp for additional classic washes, patched women’s pieces, or custom denim requests.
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
      <div className="mt-10 pt-6 border-t border-hairline text-xs leading-relaxed text-ink-muted max-w-2xl">
        <p>
          All listings show verified USD selling prices aligned with the School of Denim WhatsApp Business catalogue. Swipe through colour photos or select a colour swatch before adding to bag or messaging Andile Khumalo on WhatsApp.
        </p>
      </div>
    </div>
  );
}
