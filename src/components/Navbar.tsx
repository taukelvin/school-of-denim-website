import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';

export const APP_ROUTES = {
  home: '/',
  catalogue: '/catalogue',
  custom: '/custom-denim',
  story: '/our-story',
  contact: '/contact',
} as const;

export type PagePath = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: Array<{ to: PagePath; label: string; end?: boolean }> = [
  { to: APP_ROUTES.home, label: 'Home', end: true },
  { to: APP_ROUTES.catalogue, label: 'Catalogue' },
  { to: APP_ROUTES.custom, label: 'Custom Denim' },
  { to: APP_ROUTES.story, label: 'Our Story' },
  { to: APP_ROUTES.contact, label: 'Contact' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-canvas/95 backdrop-blur-md border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-15 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to={APP_ROUTES.home}
            onClick={() => setMobileOpen(false)}
            className="font-display text-[22px] sm:text-2xl font-semibold tracking-[0.06em] text-soft-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-seafoam-ink"
          >
            School of Denim
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-seafoam-ink ${
                    isActive ? 'text-soft-black font-semibold' : 'text-ink-muted hover:text-soft-black'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-seafoam" aria-hidden="true" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Bag) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-black"
            >
              <ShoppingBag className="w-4 h-4 text-soft-black" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-mono text-xs tabular-nums text-soft-black/80">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-soft-black hover:bg-seafoam-tint rounded-sm transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seafoam-ink"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-canvas flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="px-4 h-15 flex items-center justify-between border-b border-hairline">
            <Link
              to={APP_ROUTES.home}
              onClick={() => setMobileOpen(false)}
              className="font-display text-[22px] font-semibold tracking-[0.06em] text-soft-black"
            >
              School of Denim
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-soft-black hover:bg-seafoam-tint rounded-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile menu links" className="flex flex-col px-6 py-8 gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-4 font-display text-3xl tracking-[0.03em] border-b transition-colors ${
                    isActive
                      ? 'text-seafoam-ink border-seafoam font-semibold'
                      : 'text-soft-black border-hairline hover:text-seafoam-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto px-6 py-8 border-t border-hairline bg-surface-subtle text-sm text-ink-muted">
            <p className="text-soft-black font-semibold mb-1">Bulawayo, Zimbabwe</p>
            <p>Independent denim fashion &amp; custom reconstruction.</p>
          </div>
        </div>
      )}
    </>
  );
}
