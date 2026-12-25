import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { BRAND_INFO } from '../config/brand';
import { APP_ROUTES, type PagePath } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';

interface FooterProps {
  onGeneralWhatsApp: () => void;
}

const FOOTER_LINKS: Array<[PagePath, string]> = [
  [APP_ROUTES.home, 'Home'],
  [APP_ROUTES.catalogue, 'Catalogue'],
  [APP_ROUTES.custom, 'Custom Denim'],
  [APP_ROUTES.story, 'Our Story'],
  [APP_ROUTES.contact, 'Contact'],
];

export function Footer({ onGeneralWhatsApp }: FooterProps) {
  return (
    <footer className="mt-auto border-t-2 border-seafoam">
      {/* Combined Brand Identity Bar on white neutral so both original black artworks display unaltered */}
      <div className="bg-canvas text-soft-black border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link
            to={APP_ROUTES.home}
            aria-label="School of Denim — Home"
            className="inline-flex items-center gap-3 sm:gap-4 w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-seafoam-ink"
          >
            <img
              src="/school-of-denim-favicon-1024.png"
              alt="School of Denim icon"
              width={48}
              height={48}
              loading="lazy"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0"
            />
            <img
              src="/school-of-denim-wordmark-transparent.png"
              alt="School of Denim"
              width={2826}
              height={403}
              loading="lazy"
              className="h-7 sm:h-9 w-auto max-w-[215px] sm:max-w-none object-contain shrink-0"
            />
          </Link>
          <p className="text-xs sm:text-sm text-ink-muted">
            {BRAND_INFO.location}
            <span className="mx-2 text-seafoam" aria-hidden="true">·</span>
            Est. {BRAND_INFO.startedDate}
          </p>
        </div>
      </div>

      <div className="bg-soft-black text-canvas">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.12]">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-seafoam">{BRAND_INFO.name}</h3>
            <p className="text-sm leading-relaxed text-canvas/80 max-w-sm">
              Independent denim fashion label creating distinctive jeans, jorts, patchwork garments, matching sets, and custom reconstruction in {BRAND_INFO.location}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onGeneralWhatsApp}
                className="inline-flex items-center gap-2 h-10 px-4 text-xs font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp {BRAND_INFO.officialPhoneDisplay}</span>
              </button>
              <a
                href={BRAND_INFO.officialPhoneHref}
                className="inline-flex items-center gap-2 h-10 px-4 text-xs font-medium text-canvas bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.18] rounded-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-seafoam" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={BRAND_INFO.officialInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow School of Denim on Instagram (opens in a new tab)"
                className="inline-flex items-center gap-2 h-10 px-4 text-xs font-medium text-canvas bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.18] rounded-sm transition-colors whitespace-nowrap"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-seafoam" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-seafoam">Explore</h3>
            <ul className="space-y-2.5 text-sm text-canvas/80">
              {FOOTER_LINKS.map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-seafoam transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-seafoam">Contact &amp; Location</h3>
            <div className="space-y-2.5 text-sm text-canvas/80">
              <p className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`${BRAND_INFO.officialWhatsAppBaseUrl}?text=${encodeURIComponent(BRAND_INFO.defaultWhatsAppMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-canvas hover:text-[#25D366] font-mono text-[13px] transition-colors"
                >
                  {BRAND_INFO.officialPhoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-seafoam shrink-0" aria-hidden="true" />
                <a
                  href={BRAND_INFO.officialPhoneHref}
                  className="text-canvas hover:text-seafoam font-mono text-[13px] transition-colors"
                >
                  {BRAND_INFO.officialPhoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-seafoam shrink-0" aria-hidden="true" />
                <a
                  href={BRAND_INFO.officialEmailHref}
                  className="text-canvas hover:text-seafoam transition-colors break-all"
                >
                  {BRAND_INFO.officialEmail}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <InstagramIcon className="w-4 h-4 text-seafoam shrink-0" />
                <a
                  href={BRAND_INFO.officialInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="School of Denim on Instagram (opens in a new tab)"
                  className="text-canvas hover:text-seafoam transition-colors"
                >
                  {BRAND_INFO.officialInstagramHandle}
                </a>
              </p>
              <p className="pt-1">{BRAND_INFO.location}</p>
              <p className="font-mono text-xs text-canvas/70">{BRAND_INFO.hostname}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-canvas/80">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. {BRAND_INFO.location}.</p>
          <p>
            <span>Est. {BRAND_INFO.startedDate}</span>
            <span className="mx-2 text-seafoam" aria-hidden="true">·</span>
            <span>Founder: {BRAND_INFO.founder}</span>
          </p>
        </div>

        <p className="mt-4 pt-4 border-t border-white/[0.08] text-[11px] text-canvas/60 text-left sm:text-center">
          Website designed by{' '}
          <a
            href="https://www.aphrotrix.co.zw"
            target="_blank"
            rel="noopener noreferrer"
            className="text-canvas/75 hover:text-seafoam underline underline-offset-2 decoration-white/25 hover:decoration-seafoam transition-colors"
          >
            Aphrotrix
          </a>
        </p>
      </div>
      </div>
    </footer>
  );
}
