import { useState, type FormEvent } from 'react';
import { Mail, Phone } from 'lucide-react';
import { BRAND_INFO } from '../config/brand';
import { buildContactMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { InstagramIcon } from '../components/InstagramIcon';

interface ContactPageProps {
  onSendWhatsApp: (message: string) => void;
}

export function ContactPage({ onSendWhatsApp }: ContactPageProps) {
  // Customer enquiry state
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Product enquiry');
  const [message, setMessage] = useState('');

  const directWhatsAppHref = `${BRAND_INFO.officialWhatsAppBaseUrl}?text=${encodeURIComponent(
    BRAND_INFO.defaultWhatsAppMessage,
  )}`;

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const compiled = buildContactMessage(name, subject, message);
    onSendWhatsApp(compiled);
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
      {/* Header + Contact Enquiry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs font-medium text-seafoam-ink mb-2">Contact</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.02em] text-soft-black">
              Speak Directly with {BRAND_INFO.founder}
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
              Reach {BRAND_INFO.name} directly on WhatsApp, telephone, or email for product availability, sizing guidance, custom denim projects, or general enquiries.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-hairline text-sm">
            <div>
              <p className="text-xs text-ink-muted mb-1">WhatsApp</p>
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-soft-black hover:text-[#148A41] font-mono text-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1EBE5B]" />
                <span>{BRAND_INFO.officialPhoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-1">Telephone</p>
              <a
                href={BRAND_INFO.officialPhoneHref}
                className="inline-flex items-center gap-2 text-soft-black hover:text-seafoam-ink font-mono text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-seafoam-ink" aria-hidden="true" />
                <span>{BRAND_INFO.officialPhoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-1">Email</p>
              <a
                href={BRAND_INFO.officialEmailHref}
                className="inline-flex items-center gap-2 text-soft-black hover:text-seafoam-ink transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-seafoam-ink shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.officialEmail}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-1">Instagram</p>
              <a
                href={BRAND_INFO.officialInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow School of Denim on Instagram (opens in a new tab)"
                className="inline-flex items-center gap-2 text-soft-black hover:text-seafoam-ink transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-seafoam-ink shrink-0" />
                <span>{BRAND_INFO.officialInstagramHandle}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-1">Location</p>
              <p className="text-soft-black font-medium">{BRAND_INFO.location}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted mb-1">Official website domain</p>
              <p className="text-soft-black font-mono text-sm">{BRAND_INFO.hostname}</p>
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
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-soft-black bg-canvas hover:bg-seafoam-tint border border-hairline rounded-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-seafoam-ink" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={BRAND_INFO.officialEmailHref}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-soft-black bg-canvas hover:bg-seafoam-tint border border-hairline rounded-sm transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-seafoam-ink" aria-hidden="true" />
              <span>Send Email</span>
            </a>
            <a
              href={BRAND_INFO.officialInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow School of Denim on Instagram (opens in a new tab)"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium text-soft-black bg-canvas hover:bg-seafoam-tint border border-hairline rounded-sm transition-colors whitespace-nowrap"
            >
              <InstagramIcon className="w-4 h-4 text-seafoam-ink" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleEnquirySubmit}
            className="bg-canvas border border-hairline p-6 sm:p-8 lg:p-10 space-y-5"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-soft-black">
              Send a WhatsApp Enquiry
            </h2>
            <p className="text-sm text-ink-muted">
              Compose your message below to open WhatsApp directly with {BRAND_INFO.founder} ({BRAND_INFO.officialPhoneDisplay}).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-ink-body mb-1.5">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 bg-surface-subtle border border-hairline focus:border-seafoam-ink focus:bg-canvas focus:outline-none text-sm text-soft-black placeholder:text-ink-subtle rounded-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-ink-body mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 px-3.5 bg-surface-subtle border border-hairline focus:border-seafoam-ink focus:bg-canvas focus:outline-none text-sm text-soft-black rounded-sm"
                >
                  <option value="Product enquiry">Product enquiry</option>
                  <option value="Custom denim project">Custom denim project</option>
                  <option value="Denim jacket or shirt enquiry">Denim jacket or shirt enquiry</option>
                  <option value="General question">General question</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-ink-body mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell School of Denim which item or custom design you are asking about."
                className="w-full p-3.5 bg-surface-subtle border border-hairline focus:border-seafoam-ink focus:bg-canvas focus:outline-none text-sm text-soft-black placeholder:text-ink-subtle rounded-sm resize-y"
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
    </div>
  );
}
