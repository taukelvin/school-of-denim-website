import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

export type PageRoute = 'home' | 'shop' | 'custom' | 'story' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'custom', label: 'Custom' },
  { id: 'story', label: 'Our Story' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate, bagCount, onOpenBag }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#090B0D]/92 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-15 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('home');
            }}
            className="font-display text-[22px] sm:text-2xl font-semibold tracking-[0.06em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C7FA3]"
          >
            School of Denim
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C7FA3] ${
                    active ? 'text-white' : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#5C7FA3]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Bag) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#171A1D] hover:bg-[#23272C] border border-white/[0.12] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C7FA3]"
            >
              <ShoppingBag className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-mono text-xs tabular-nums text-[#A5A5A5]">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-[#171A1D] rounded-sm transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C7FA3]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[#090B0D]/98 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="px-4 h-15 flex items-center justify-between border-b border-white/[0.08]">
            <span className="font-display text-[22px] font-semibold tracking-[0.06em] text-white">
              School of Denim
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:bg-[#171A1D] rounded-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile menu links" className="flex flex-col px-6 py-8 gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  className={`py-4 font-display text-3xl tracking-[0.03em] border-b border-white/[0.08] transition-colors ${
                    active ? 'text-[#89ABC9]' : 'text-white hover:text-[#89ABC9]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-auto px-6 py-8 border-t border-white/[0.08] text-sm text-[#A5A5A5]">
            <p className="text-white font-medium mb-1">Bulawayo, Zimbabwe</p>
            <p>Independent denim fashion &amp; custom reconstruction.</p>
          </div>
        </div>
      )}
    </>
  );
}
