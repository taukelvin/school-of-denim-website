import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../config/brand';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { APP_ROUTES } from '../components/Navbar';

interface StoryPageProps {
  onGeneralWhatsApp: () => void;
}

const STORY_HERO_IMAGE = '/assets/aistudio/IMG-20261223-WA0007_a1cd7391.jpg';
const STORY_SIDE_IMAGE = '/assets/aistudio/IMG-20261223-WA0006_47ee8455.jpg';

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

export function StoryPage({ onGeneralWhatsApp }: StoryPageProps) {
  return (
    <div className="flex flex-col">
      {/* Intro & Hero Portrait */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-18 lg:pt-20 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-seafoam-ink mb-3">
              Our story · {BRAND_INFO.location}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-[0.02em] text-soft-black [text-wrap:balance]">
              Built step by step through creativity, craftsmanship, faith, and commitment.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-body max-w-2xl">
              {BRAND_INFO.name} is an independent Zimbabwean denim label founded by {BRAND_INFO.founder}. It is not built on factory shortcuts or reselling generic stock—every chapter of the brand grew from hands-on work with denim.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[520px] aspect-[3/4] overflow-hidden bg-surface-subtle border border-hairline">
              <img
                src={STORY_HERO_IMAGE}
                alt="Andile Khumalo standing in front of a window wearing a dark blue denim two-piece outfit with short-sleeve boxy shirt and wide-leg trousers"
                width={1920}
                height={2560}
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Timeline */}
      <section className="w-full bg-surface-subtle border-y border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-seafoam-ink mb-2">Timeline</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-soft-black">
                How School of Denim Started
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
              {TIMELINE.map((entry) => (
                <article key={entry.date} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8">
                  <div className="sm:col-span-3">
                    <p className="font-mono text-sm font-medium text-seafoam-ink">{entry.date}</p>
                  </div>
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="font-display text-2xl font-medium text-soft-black tracking-[0.015em]">
                      {entry.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-ink-body">
                      {entry.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Supporting Story Photograph & Founder Profile */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[460px] aspect-[3/4] overflow-hidden bg-surface-subtle border border-hairline">
              <img
                src={STORY_SIDE_IMAGE}
                alt="Side view of Andile Khumalo wearing the dark blue denim two-piece outfit showing the relaxed sleeve drape and full-length wide-leg trousers"
                width={1920}
                height={2560}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-medium text-seafoam-ink mb-2">Founder</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-soft-black tracking-[0.02em]">
                {BRAND_INFO.founder}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">{BRAND_INFO.founderRole}</p>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-ink-body max-w-2xl">
              Based in {BRAND_INFO.location}, Andile personally leads every aspect of {BRAND_INFO.name}—from sourcing and customising denim pieces to tailoring original garments and speaking directly with customers through WhatsApp.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to={APP_ROUTES.catalogue}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover rounded-sm transition-colors"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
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
