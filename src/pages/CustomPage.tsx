import { useState, type FormEvent } from 'react';
import { BRAND_INFO, EDITORIAL_IMAGES } from '../config/brand';
import { buildCustomEnquiryMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface CustomPageProps {
  onSendWhatsApp: (message: string) => void;
}

const GARMENT_OPTIONS = [
  'Customised Jeans',
  'Patchwork Jeans',
  'Customised Jorts',
  'Denim Jacket',
  'Denim Shirt',
  'Two-Piece Denim Set',
];

const STYLE_OPTIONS = [
  'Patchwork & panel splicing',
  'Contrast topstitching',
  'Distressing & raw hem finishing',
  'Full custom reconstruction',
  'Open to design suggestions',
];

const WASH_OPTIONS = [
  'Light wash blue',
  'Medium classic indigo',
  'Dark charcoal / black',
  'Mixed contrast panels',
  'To be confirmed on WhatsApp',
];

export function CustomPage({ onSendWhatsApp }: CustomPageProps) {
  const [garmentType, setGarmentType] = useState(GARMENT_OPTIONS[0]);
  const [styleApproach, setStyleApproach] = useState(STYLE_OPTIONS[0]);
  const [washPreference, setWashPreference] = useState(WASH_OPTIONS[0]);
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = buildCustomEnquiryMessage({
      garmentType,
      styleApproach,
      washPreference,
      customerName,
      notes,
    });
    onSendWhatsApp(message);
  };

  return (
    <div className="flex flex-col">
      {/* Header banner */}
      <section className="relative w-full overflow-hidden border-b border-white/[0.08] bg-[#111417]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 px-4 sm:px-6 lg:px-10 py-14 sm:py-20 flex flex-col justify-center">
            <p className="text-xs text-[#89ABC9] mb-3">Custom denim &amp; reconstruction</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-[0.02em] text-white [text-wrap:balance]">
              Tailored around your idea.
            </h1>
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#C7CDD3] max-w-xl">
              {BRAND_INFO.name} specialises in customised denim clothing, patchwork construction, and reworked garments created individually by {BRAND_INFO.founder} in {BRAND_INFO.location}.
            </p>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#A5A5A5] max-w-xl">
              Every custom project is quoted and scheduled directly through WhatsApp once your garment choice, fabric, and design details are discussed. No fixed customisation fees or turnaround promises are assumed here.
            </p>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] bg-[#171A1D] overflow-hidden">
            <img
              src={EDITORIAL_IMAGES.atelier}
              alt="Tailor hands stitching heavy denim on a sewing machine inside the workshop"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[22%_85%] scale-[1.14] origin-bottom-left"
            />
          </div>
        </div>
      </section>

      {/* Capabilities + Interactive Enquiry Builder */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Process Overview */}
        <div className="lg:col-span-5 space-y-10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[0.02em] text-white mb-6">
              How Custom Enquiries Work
            </h2>
            <ol className="space-y-6">
              {[
                {
                  step: '01.',
                  title: 'Share your garment concept',
                  body: 'Choose a piece—jeans, jorts, denim jacket, shirt, or matching set—and describe the silhouette, wash, or patchwork look you want.',
                },
                {
                  step: '02.',
                  title: 'Confirm fabric & sizing on WhatsApp',
                  body: 'Speak directly with Andile to review denim availability, measurements, stitching details, and whether you are bringing your own piece or ordering one.',
                },
                {
                  step: '03.',
                  title: 'Agree on price & schedule directly',
                  body: 'Final pricing and realistic timing depend on garment complexity and are confirmed personally before work begins.',
                },
              ].map((item) => (
                <li key={item.step} className="pb-6 border-b border-white/[0.08] last:border-b-0">
                  <p className="font-mono text-xs text-[#89ABC9] mb-1.5">{item.step}</p>
                  <h3 className="text-base font-semibold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#A5A5A5]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right: Custom Enquiry Builder Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-[#111417] border border-white/[0.08] p-6 sm:p-8 lg:p-10 space-y-6"
          >
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-white">
                Start a Custom Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#A5A5A5]">
                Prepare a structured message to send straight to {BRAND_INFO.name} on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="custom-garment" className="block text-xs font-medium text-[#C7CDD3] mb-2">
                  Garment category
                </label>
                <select
                  id="custom-garment"
                  value={garmentType}
                  onChange={(e) => setGarmentType(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white rounded-sm"
                >
                  {GARMENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="custom-style" className="block text-xs font-medium text-[#C7CDD3] mb-2">
                  Design approach
                </label>
                <select
                  id="custom-style"
                  value={styleApproach}
                  onChange={(e) => setStyleApproach(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white rounded-sm"
                >
                  {STYLE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="custom-wash" className="block text-xs font-medium text-[#C7CDD3] mb-2">
                  Preferred denim wash
                </label>
                <select
                  id="custom-wash"
                  value={washPreference}
                  onChange={(e) => setWashPreference(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white rounded-sm"
                >
                  {WASH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="custom-name" className="block text-xs font-medium text-[#C7CDD3] mb-2">
                  Your name (optional)
                </label>
                <input
                  id="custom-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white placeholder:text-[#6C7278] rounded-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="custom-notes" className="block text-xs font-medium text-[#C7CDD3] mb-2">
                Measurements, fit &amp; inspiration notes
              </label>
              <textarea
                id="custom-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe fit (wide-leg, boxy, oversized), waist/size, or specific panel details you have in mind."
                className="w-full p-3.5 bg-[#171A1D] border border-white/[0.12] focus:border-[#5C7FA3] focus:outline-none text-sm text-white placeholder:text-[#6C7278] rounded-sm resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-8 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Send Custom Enquiry on WhatsApp</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
