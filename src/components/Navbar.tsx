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
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Zone 1: Combined Header Identity — [ORIGINAL LOGO SYMBOL] [SCHOOL OF DENIM LETTERING] */}
          <Link
            to={APP_ROUTES.home}
            onClick={() => setMobileOpen(false)}
            aria-label="School of Denim — Home"
            className="inline-flex items-center gap-1.5 min-[390px]:gap-2 lg:gap-2.5 py-1 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-seafoam-ink"
          >
            <img
              src="/school-of-denim-favicon-1024.png"
              alt="School of Denim symbol"
              width={40}
              height={40}
              loading="eager"
              decoding="sync"
              className="w-7 h-7 min-[390px]:w-8 min-[390px]:h-8 sm:w-9 sm:h-9 md:w-8 md:h-8 lg:w-9 lg:h-9 object-contain shrink-0"
            />
            <img
              src="/school-of-denim-wordmark-transparent.png"
              alt="School of Denim"
              width={2826}
              height={403}
              loading="eager"
              decoding="sync"
              className="h-[18px] min-[360px]:h-[20px] min-[390px]:h-[22px] min-[420px]:h-6 sm:h-7 md:h-6 lg:h-7 xl:h-8 w-auto max-w-full min-w-0 object-contain object-left"
            />
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-3.5 lg:gap-7 text-[13px] lg:text-sm font-medium shrink-0">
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
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-9 sm:h-10 px-2.5 sm:px-3.5 lg:px-4 text-xs sm:text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-black"
            >
              <ShoppingBag className="w-4 h-4 text-soft-black shrink-0" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-mono text-[11px] sm:text-xs tabular-nums text-soft-black/80">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 text-soft-black hover:bg-seafoam-tint rounded-sm transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seafoam-ink"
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
          <div className="px-4 h-16 flex items-center justify-between gap-4 border-b border-hairline">
            <Link
              to={APP_ROUTES.home}
              onClick={() => setMobileOpen(false)}
              aria-label="School of Denim — Home"
              className="inline-flex items-center gap-2.5 py-1 min-w-0"
            >
              <img
                src="/school-of-denim-favicon-1024.png"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                loading="eager"
                className="w-8 h-8 object-contain shrink-0"
              />
              <img
                src="/school-of-denim-wordmark-transparent.png"
                alt="School of Denim"
                width={2826}
                height={403}
                loading="eager"
                className="h-6 w-auto max-w-[190px] object-contain shrink-0"
              />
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
