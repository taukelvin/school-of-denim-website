import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, EDITORIAL_IMAGES } from '../config/brand';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { PageRoute } from '../components/Navbar';

interface StoryPageProps {
  onNavigate: (page: PageRoute) => void;
  onGeneralWhatsApp: () => void;
}

const TIMELINE = [
  {
    date: 'April 2024',
    title: 'Thrifting & Reselling Jeans',
    body: 'School of Denim began in Bulawayo when Andile Khumalo started thrifting and reselling jeans. Working directly with reclaimed pairs built a sharp eye for fabric weight, wash, fit, and everyday wearability.',
  },
  {
    date: '2024 – 2025',
    title: 'Customising & Reworking Pieces',
    body: 'A growing interest in denim naturally moved beyond resale into customising thrifted jeans—introducing contrast panels, patchwork layouts, distressing, and distinctive personal touches.',
  },
  {
    date: 'October 2025',
    title: 'Receiving a Sewing Machine',
    body: 'In October 2025, receiving a sewing machine marked a turning point. It made it possible to progress from reworking pairs into constructing denim clothing directly.',
  },
  {
    date: 'Today',
    title: 'An Independent Denim Fashion Label',
    body: 'What began as an interest in denim has grown into a fashion business built around creativity, craftsmanship, faith, and commitment—with Andile leading the label as founder, owner, tailor, and fashion designer.',
  },
];

export function StoryPage({ onNavigate, onGeneralWhatsApp }: StoryPageProps) {
  return (
    <div className="flex flex-col">
      {/* Intro */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 pb-12 sm:pb-16">
        <div className="max-w-3xl">
          <p className="text-xs text-[#89ABC9] mb-3">Our story · {BRAND_INFO.location}</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-[0.02em] text-white [text-wrap:balance]">
            Built step by step through creativity, craftsmanship, faith, and commitment.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#C7CDD3] max-w-2xl">
            {BRAND_INFO.name} is an independent Zimbabwean denim label founded by {BRAND_INFO.founder}. It is not built on factory shortcuts or reselling generic stock—every chapter of the brand grew from hands-on work with denim.
          </p>
        </div>
      </section>

      {/* Editorial Craft Photograph */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-14 sm:pb-20">
        <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#171A1D] border border-white/[0.08]">
          <img
            src={EDITORIAL_IMAGES.atelier}
            alt="Hands tailoring heavy raw indigo denim under a sewing machine with shears and chalk markings"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[22%_85%] scale-[1.14] origin-bottom-left"
          />
        </div>
        <p className="mt-3 text-xs text-[#A5A5A5]">
          Editorial illustration of denim tailoring craftsmanship. Not a photograph of a specific named workshop address.
        </p>
      </section>

      {/* Authentic Timeline */}
      <section className="w-full bg-[#111417] border-y border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs text-[#89ABC9] mb-2">Timeline</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-white">
                How School of Denim Started
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                Every milestone presented here reflects the verified history of {BRAND_INFO.name}.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {TIMELINE.map((entry) => (
                <article key={entry.date} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8">
                  <div className="sm:col-span-3">
                    <p className="font-mono text-sm text-[#89ABC9]">{entry.date}</p>
                  </div>
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="font-display text-2xl font-medium text-white tracking-[0.015em]">
                      {entry.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#C7CDD3]">
                      {entry.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#89ABC9] mb-2">Founder</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-[0.02em]">
              {BRAND_INFO.founder}
            </h2>
            <p className="mt-2 text-sm text-[#A5A5A5]">{BRAND_INFO.founderRole}</p>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm sm:text-base leading-relaxed text-[#C7CDD3]">
              Based in {BRAND_INFO.location}, Andile personally leads every aspect of {BRAND_INFO.name}—from sourcing and customising denim pieces to tailoring original garments and speaking directly with customers through WhatsApp.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-[#090B0D] bg-white hover:bg-[#E5E8EC] rounded-sm transition-colors cursor-pointer"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onGeneralWhatsApp}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
