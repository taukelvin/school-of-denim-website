import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { APP_ROUTES } from '../components/Navbar';

export function NotFoundPage() {
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-32">
      <div className="max-w-xl space-y-6">
        <p className="font-mono text-xs font-medium text-seafoam-ink">404 · Page not found</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.02em] text-soft-black">
          This page could not be found.
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
          The link you followed may have moved or does not exist. Explore School of Denim using the main pages below.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to={APP_ROUTES.home}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to={APP_ROUTES.catalogue}
            className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-soft-black bg-canvas hover:bg-seafoam-tint border border-hairline rounded-sm transition-colors"
          >
            <span>View Catalogue</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
