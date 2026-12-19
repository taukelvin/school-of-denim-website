import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { BRAND_INFO, type StoreConfig } from '../config/brand';
import { APP_ROUTES, type PagePath } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  storeConfig: StoreConfig;
  onGeneralWhatsApp: () => void;
}

const FOOTER_LINKS: Array<[PagePath, string]> = [
  [APP_ROUTES.home, 'Home'],
  [APP_ROUTES.catalogue, 'Catalogue'],
  [APP_ROUTES.custom, 'Custom Denim'],
  [APP_ROUTES.story, 'Our Story'],
  [APP_ROUTES.contact, 'Contact'],
];

export function Footer({ storeConfig, onGeneralWhatsApp }: FooterProps) {
  const socials = [
    { label: 'Instagram', url: storeConfig.instagramUrl.trim() },
    { label: 'TikTok', url: storeConfig.tiktokUrl.trim() },
    { label: 'Facebook', url: storeConfig.facebookUrl.trim() },
  ].filter((item) => /^https?:\/\//i.test(item.url));

  return (
    <footer className="bg-[#090B0D] border-t border-white/[0.08] mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to={APP_ROUTES.home}
              className="inline-block font-display text-3xl font-semibold tracking-[0.06em] text-white"
            >
              {BRAND_INFO.name}
            </Link>
            <p className="text-sm leading-relaxed text-[#A5A5A5] max-w-sm">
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
                className="inline-flex items-center gap-2 h-10 px-4 text-xs font-medium text-white bg-[#171A1D] hover:bg-[#23272C] border border-white/[0.12] rounded-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#89ABC9]" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#A5A5A5]">
              {FOOTER_LINKS.map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-white">Contact &amp; Location</h3>
            <div className="space-y-2.5 text-sm text-[#A5A5A5]">
              <p className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`${BRAND_INFO.officialWhatsAppBaseUrl}?text=${encodeURIComponent(BRAND_INFO.defaultWhatsAppMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#25D366] font-mono text-[13px] transition-colors"
                >
                  {BRAND_INFO.officialPhoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#89ABC9] shrink-0" aria-hidden="true" />
                <a
                  href={BRAND_INFO.officialPhoneHref}
                  className="text-white hover:text-[#89ABC9] font-mono text-[13px] transition-colors"
                >
                  {BRAND_INFO.officialPhoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#89ABC9] shrink-0" aria-hidden="true" />
                <a
                  href={BRAND_INFO.officialEmailHref}
                  className="text-white hover:text-[#89ABC9] transition-colors break-all"
                >
                  {BRAND_INFO.officialEmail}
                </a>
              </p>
              <p className="pt-1">{BRAND_INFO.location}</p>
              <p className="font-mono text-xs text-white/70">{BRAND_INFO.hostname}</p>
            </div>

            {socials.length > 0 && (
              <div className="pt-3 flex flex-wrap gap-4 text-sm">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#89ABC9] underline underline-offset-4 transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A5A5A5]">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. {BRAND_INFO.location}.</p>
          <p>
            <span>Est. {BRAND_INFO.startedDate}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Founder: {BRAND_INFO.founder}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
