import { useState, type FormEvent } from 'react';
import { Check, Mail, Phone, Save } from 'lucide-react';
import { BRAND_INFO, type StoreConfig } from '../config/brand';
import { buildContactMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ContactPageProps {
  storeConfig: StoreConfig;
  onSaveStoreConfig: (next: StoreConfig) => void;
  onSendWhatsApp: (message: string) => void;
}

export function ContactPage({
  storeConfig,
  onSaveStoreConfig,
  onSendWhatsApp,
}: ContactPageProps) {
  // Customer enquiry state
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Product enquiry');
  const [message, setMessage] = useState('');

  // Optional social links state
  const [instagramUrl, setInstagramUrl] = useState(storeConfig.instagramUrl);
  const [tiktokUrl, setTiktokUrl] = useState(storeConfig.tiktokUrl);
  const [facebookUrl, setFacebookUrl] = useState(storeConfig.facebookUrl);
  const [savedNotice, setSavedNotice] = useState(false);

  const directWhatsAppHref = `${BRAND_INFO.officialWhatsAppBaseUrl}?text=${encodeURIComponent(
    BRAND_INFO.defaultWhatsAppMessage,
  )}`;

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const compiled = buildContactMessage(name, subject, message);
    onSendWhatsApp(compiled);
  };

  const handleSaveSocials = (e: FormEvent) => {
    e.preventDefault();
    onSaveStoreConfig({
      whatsappNumber: BRAND_INFO.officialWhatsAppDigits,
      instagramUrl: instagramUrl.trim(),
      tiktokUrl: tiktokUrl.trim(),
      facebookUrl: facebookUrl.trim(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-16">
      {/* Header + Contact Enquiry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs text-[#89ABC9] mb-2">Contact</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.02em] text-white">
              Speak Directly with {BRAND_INFO.founder}
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A5A5A5]">
              Reach {BRAND_INFO.name} directly on WhatsApp, telephone, or email for product availability, sizing guidance, custom denim projects, or general enquiries.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/[0.08] text-sm">
            <div>
              <p className="text-xs text-[#A5A5A5] mb-1">WhatsApp</p>
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white hover:text-[#25D366] font-mono text-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>{BRAND_INFO.officialPhoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-[#A5A5A5] mb-1">Telephone</p>
              <a
                href={BRAND_INFO.officialPhoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#89ABC9] font-mono text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
                <span>{BRAND_INFO.officialPhoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-[#A5A5A5] mb-1">Email</p>
              <a
                href={BRAND_INFO.officialEmailHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#89ABC9] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#89ABC9] shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.officialEmail}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-[#A5A5A5] mb-1">Location</p>
              <p className="text-white font-medium">{BRAND_INFO.location}</p>
            </div>
            <div>
              <p className="text-xs text-[#A5A5A5] mb-1">Official website domain</p>
              <p className="text-white font-mono text-sm">{BRAND_INFO.hostname}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={BRAND_INFO.officialPhoneHref}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-white bg-[#171A1D] hover:bg-[#23272C] border border-white/[0.12] rounded-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={BRAND_INFO.officialEmailHref}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-white bg-[#171A1D] hover:bg-[#23272C] border border-white/[0.12] rounded-sm transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleEnquirySubmit}
            className="bg-[#111417] border border-white/[0.08] p-6 sm:p-8 lg:p-10 space-y-5"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-white">
              Send a WhatsApp Enquiry
            </h2>
            <p className="text-sm text-[#A5A5A5]">
              Compose your message below to open WhatsApp directly with {BRAND_INFO.founder} ({BRAND_INFO.officialPhoneDisplay}).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs text-[#C7CDD3] mb-1.5">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white placeholder:text-[#6C7278] rounded-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs text-[#C7CDD3] mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white rounded-sm"
                >
                  <option value="Product enquiry">Product enquiry</option>
                  <option value="Custom denim project">Custom denim project</option>
                  <option value="Denim jacket or shirt enquiry">Denim jacket or shirt enquiry</option>
                  <option value="General question">General question</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs text-[#C7CDD3] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell School of Denim which item or custom design you are asking about."
                className="w-full p-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white placeholder:text-[#6C7278] rounded-sm resize-y"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Continue to WhatsApp</span>
            </button>
          </form>
        </div>
      </div>

      {/* Optional Social Links & Domain Readiness */}
      <div className="pt-12 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-12">
        <form
          onSubmit={handleSaveSocials}
          className="lg:col-span-7 bg-[#111417] border border-white/[0.08] p-6 sm:p-8 space-y-5"
        >
          <div>
            <p className="text-xs text-[#89ABC9] mb-1">Social links (optional)</p>
            <h2 className="font-display text-2xl font-semibold text-white tracking-[0.02em]">
              Add Verified Social Accounts
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A5A5A5]">
              Links added here appear in the footer once provided. Official WhatsApp, telephone, and email are permanently set in <span className="font-mono text-white/80">src/config/brand.ts</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="cfg-ig" className="block text-xs text-[#C7CDD3] mb-1.5">
                Instagram URL (optional)
              </label>
              <input
                id="cfg-ig"
                type="url"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="https://instagram.com/..."
                className="w-full h-10 px-3 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-xs text-white placeholder:text-[#6C7278] rounded-sm"
              />
            </div>
            <div>
              <label htmlFor="cfg-tt" className="block text-xs text-[#C7CDD3] mb-1.5">
                TikTok URL (optional)
              </label>
              <input
                id="cfg-tt"
                type="url"
                value={tiktokUrl}
                onChange={(e) => setTiktokUrl(e.target.value)}
                placeholder="https://tiktok.com/@..."
                className="w-full h-10 px-3 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-xs text-white placeholder:text-[#6C7278] rounded-sm"
              />
            </div>
            <div>
              <label htmlFor="cfg-fb" className="block text-xs text-[#C7CDD3] mb-1.5">
                Facebook URL (optional)
              </label>
              <input
                id="cfg-fb"
                type="url"
                value={facebookUrl}
                onChange={(e) => setFacebookUrl(e.target.value)}
                placeholder="https://facebook.com/..."
                className="w-full h-10 px-3 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-xs text-white placeholder:text-[#6C7278] rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#171A1D] hover:bg-[#23272C] border border-white/[0.15] rounded-sm transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
              <span>Save Social Links</span>
            </button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#89ABC9]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Saved locally
              </span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs text-[#89ABC9]">Domain readiness</p>
          <h3 className="font-display text-2xl font-semibold text-white tracking-[0.02em]">
            {BRAND_INFO.hostname}
          </h3>
          <p className="text-sm leading-relaxed text-[#A5A5A5]">
            SEO canonical tags, Open Graph metadata, <span className="font-mono text-xs text-white/80">sitemap.xml</span>, and <span className="font-mono text-xs text-white/80">robots.txt</span> are configured for <span className="font-mono text-xs text-white/80">{BRAND_INFO.domain}</span>.
          </p>
          <dl className="pt-3 space-y-2.5 text-xs border-t border-white/[0.08]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#A5A5A5]">Registrar</dt>
              <dd className="text-white">{BRAND_INFO.registrar}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#A5A5A5]">Current nameservers</dt>
              <dd className="font-mono text-white text-right">
                {BRAND_INFO.defaultNameservers.join(', ')}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#A5A5A5]">DNS status</dt>
              <dd className="text-white">Unmodified (ready for hosting target)</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
