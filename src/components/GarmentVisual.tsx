import { useState } from 'react';
import { Scissors } from 'lucide-react';
import type { PlateStyle, Product } from '../data/catalogue';

interface GarmentVisualProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

/**
 * Renders each garment's unique visual:
 * - Either its dedicated high-resolution generated photograph (strictly zero visible faces), or
 * - A bespoke architectural denim construction plate SVG tailored to that exact SKU so no two
 *   products ever reuse the same image or fall back to empty grey placeholders.
 */
export function GarmentVisual({ product, className = '', priority = false }: GarmentVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#171A1D] ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${product.imageClassName ?? 'object-center'}`}
        />
      </div>
    );
  }

  return (
    <DenimPatternPlate
      style={product.plateStyle ?? 'classic_jeans'}
      title={product.name}
      className={className}
    />
  );
}

interface DenimPatternPlateProps {
  style: PlateStyle;
  title: string;
  className?: string;
}

const PLATE_PALETTES: Record<
  PlateStyle,
  { bg: string; fillA: string; fillB: string; stitch: string; accent: string; spec: string }
> = {
  jorts_light: {
    bg: 'from-[#161B21] via-[#12161B] to-[#0D1014]',
    fillA: '#7F9FBD',
    fillB: '#6E8EAC',
    stitch: '#E2EBF2',
    accent: '#9CBAD6',
    spec: 'Light wash · Wide knee cut',
  },
  patched_denim_women: {
    bg: 'from-[#14191F] via-[#11151A] to-[#0C0F13]',
    fillA: '#4A6885',
    fillB: '#2E4357',
    stitch: '#D5E1EC',
    accent: '#8FA8BF',
    spec: 'Medium wash · Geometric patch',
  },
  baggy_jorts_dark: {
    bg: 'from-[#151719] via-[#111315] to-[#0B0D0F]',
    fillA: '#282C30',
    fillB: '#1D2024',
    stitch: '#9DA5AD',
    accent: '#59616A',
    spec: 'Charcoal wash · Oversized volume',
  },
  customised_jeans_panel: {
    bg: 'from-[#151B22] via-[#11161C] to-[#0C0F14]',
    fillA: '#6E8EAB',
    fillB: '#E2E6EA',
    stitch: '#FFFFFF',
    accent: '#4F6C87',
    spec: 'Contrast outer panel splice',
  },
  customised_jorts_washed: {
    bg: 'from-[#16181A] via-[#121416] to-[#0B0D0F]',
    fillA: '#3B4046',
    fillB: '#2B2F34',
    stitch: '#C7CDD3',
    accent: '#7D848C',
    spec: 'Washed slate · Raw hem',
  },
  classic_jeans: {
    bg: 'from-[#14171B] via-[#101316] to-[#0B0D0F]',
    fillA: '#475D73',
    fillB: '#384B5E',
    stitch: '#D9C3B0',
    accent: '#68829C',
    spec: 'Straight cut · Five-pocket',
  },
  denim_jackets_enquiry: {
    bg: 'from-[#14191E] via-[#111418] to-[#0B0D0F]',
    fillA: '#2F3F4F',
    fillB: '#232F3B',
    stitch: '#D4DCE4',
    accent: '#5C7FA3',
    spec: 'Custom draft · Made to enquiry',
  },
  denim_shirts_enquiry: {
    bg: 'from-[#16191D] via-[#111418] to-[#0B0D0F]',
    fillA: '#3C5166',
    fillB: '#2C3D4E',
    stitch: '#DCE4EC',
    accent: '#7896B3',
    spec: 'Tailored shirt · Made to enquiry',
  },
};

function DenimPatternPlate({ style, title, className = '' }: DenimPatternPlateProps) {
  const palette = PLATE_PALETTES[style];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-b ${palette.bg} denim-twill-surface flex flex-col justify-between p-5 ${className}`}
      role="img"
      aria-label={`${title} technical garment pattern plate`}
    >
      {/* Subtle architectural drafting hairlines */}
      <div className="pointer-events-none absolute inset-4 border border-white/[0.06]" />
      <div className="pointer-events-none absolute inset-x-4 top-1/2 border-t border-dashed border-white/[0.06]" />

      {/* Quiet top note */}
      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.04em] text-[#A5A5A5] font-mono">
        <span>Pattern study</span>
        <Scissors className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
      </div>

      {/* Bespoke garment construction silhouette */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        <svg
          viewBox="0 0 220 260"
          className="w-[74%] max-w-[205px] h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:-translate-y-1"
          fill="none"
          aria-hidden="true"
        >
          {(style === 'jorts_light' || style === 'baggy_jorts_dark' || style === 'customised_jorts_washed') && (
            <g>
              {/* Waistband */}
              <path
                d="M42 42 H178 L184 62 H36 Z"
                fill={palette.fillB}
                stroke={palette.stitch}
                strokeWidth="1.2"
              />
              {/* Left & right wide legs */}
              <path
                d="M36 62 L24 202 H98 L110 116 L122 202 H196 L184 62 Z"
                fill={palette.fillA}
                stroke={palette.stitch}
                strokeWidth="1.2"
              />
              {/* Center fly stitch */}
              <path d="M110 42 V116" stroke={palette.stitch} strokeWidth="1" strokeDasharray="3 3" />
              <path d="M110 62 V102 C110 108 103 111 98 111" stroke={palette.stitch} strokeWidth="1" strokeDasharray="2.5 2.5" />
              {/* Side pockets */}
              <path d="M36 74 C56 76 66 90 68 108" stroke={palette.stitch} strokeWidth="1.1" strokeDasharray="2.5 2.5" />
              <path d="M184 74 C164 76 154 90 152 108" stroke={palette.stitch} strokeWidth="1.1" strokeDasharray="2.5 2.5" />
              {/* Belt loops */}
              {[58, 86, 134, 162].map((x) => (
                <rect key={x} x={x} y="40" width="5" height="22" fill={palette.fillB} stroke={palette.stitch} strokeWidth="0.9" />
              ))}
              {/* Custom details per SKU */}
              {style === 'baggy_jorts_dark' && (
                <>
                  <path d="M40 62 L32 202 M180 62 L188 202" stroke={palette.accent} strokeWidth="2.5" />
                  <path d="M24 188 H99 M121 188 H196" stroke={palette.stitch} strokeWidth="1" strokeDasharray="3 3" />
                </>
              )}
              {style === 'customised_jorts_washed' && (
                <>
                  <path d="M38 114 H94 M126 114 H182" stroke={palette.accent} strokeWidth="1" strokeDasharray="2 3" />
                  {/* Raw frayed bottom edge */}
                  <path
                    d="M24 202 L29 208 L35 202 L42 209 L50 202 L58 208 L68 202 L77 209 L88 202 L98 207 M122 202 L131 208 L142 202 L152 209 L163 202 L173 208 L184 202 L195 207"
                    stroke={palette.stitch}
                    strokeWidth="1"
                  />
                  {/* Diagonal seam patch */}
                  <rect x="136" y="132" width="38" height="40" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1" strokeDasharray="2 2" />
                </>
              )}
              {style === 'jorts_light' && (
                <>
                  <path d="M25 190 H99 M121 190 H195" stroke={palette.stitch} strokeWidth="1" strokeDasharray="3 2.5" />
                </>
              )}
              {/* Button */}
              <circle cx="110" cy="52" r="4" fill="#D4D8DD" stroke="#171A1D" strokeWidth="1" />
            </g>
          )}

          {(style === 'patched_denim_women' || style === 'customised_jeans_panel' || style === 'classic_jeans') && (
            <g>
              {/* Waistband */}
              <path
                d="M54 20 H166 L172 38 H48 Z"
                fill={palette.fillB}
                stroke={palette.stitch}
                strokeWidth="1.2"
              />
              {/* Full length wide/straight legs */}
              <path
                d="M48 38 L34 242 H98 L110 92 L122 242 H186 L172 38 Z"
                fill={palette.fillA}
                stroke={palette.stitch}
                strokeWidth="1.2"
              />
              {/* Contrast spliced outer panels for Customised Jeans */}
              {style === 'customised_jeans_panel' && (
                <>
                  <path d="M48 38 L34 242 H56 L66 38 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.1" />
                  <path d="M172 38 L186 242 H164 L154 38 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.1" />
                </>
              )}
              {/* Geometric rear/knee patch motif for Patched Denim Women */}
              {style === 'patched_denim_women' && (
                <>
                  <path d="M62 72 L96 66 L100 102 L60 98 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
                  <path d="M124 66 L158 72 L160 98 L120 102 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
                  <path d="M50 132 L82 146 L76 196 L42 184 Z" fill={palette.fillB} stroke={palette.accent} strokeWidth="1" strokeDasharray="3 2" />
                  <path d="M138 142 L172 128 L178 182 L144 196 Z" fill={palette.fillB} stroke={palette.accent} strokeWidth="1" strokeDasharray="3 2" />
                </>
              )}
              {/* Center fly and pocket seams */}
              <path d="M110 20 V92" stroke={palette.stitch} strokeWidth="1" strokeDasharray="3 3" />
              <path d="M48 54 C66 56 76 68 78 82" stroke={palette.stitch} strokeWidth="1" strokeDasharray="2.5 2.5" />
              <path d="M172 54 C154 56 144 68 142 82" stroke={palette.stitch} strokeWidth="1" strokeDasharray="2.5 2.5" />
              {/* Hem stitch */}
              <path d="M35 232 H99 M121 232 H185" stroke={palette.stitch} strokeWidth="1" strokeDasharray="3 2.5" />
              {/* Belt loops */}
              {[66, 90, 130, 154].map((x) => (
                <rect key={x} x={x} y="18" width="4.5" height="20" fill={palette.fillB} stroke={palette.stitch} strokeWidth="0.9" />
              ))}
              <circle cx="110" cy="29" r="3.8" fill="#D4D8DD" stroke="#171A1D" strokeWidth="1" />
            </g>
          )}

          {style === 'denim_jackets_enquiry' && (
            <g>
              {/* Sleeves */}
              <path d="M62 48 L22 92 L36 188 L64 184 L58 106 L74 88 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              <path d="M158 48 L198 92 L184 188 L156 184 L162 106 L146 88 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              {/* Torso */}
              <path d="M62 48 L88 38 H132 L158 48 L160 202 H60 Z" fill={palette.fillA} stroke={palette.stitch} strokeWidth="1.2" />
              {/* Collar */}
              <path d="M88 38 L110 56 L78 66 L74 44 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              <path d="M132 38 L110 56 L142 66 L146 44 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              {/* Center placket */}
              <rect x="104" y="56" width="12" height="146" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1" strokeDasharray="3 2.5" />
              {/* Chest pockets */}
              <path d="M68 88 H98 V122 L83 128 L68 122 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1" />
              <path d="M122 88 H152 V122 L137 128 L122 122 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1" />
              {/* Vertical trucker seams */}
              <path d="M74 128 V192 M96 128 V192 M124 128 V192 M146 128 V192" stroke={palette.accent} strokeWidth="1" strokeDasharray="2.5 2.5" />
              {/* Waistband */}
              <path d="M60 188 H160 V202 H60 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.1" />
              {/* Metallic buttons */}
              {[78, 108, 138, 168, 195].map((y) => (
                <circle key={y} cx="110" cy={y} r="3" fill="#D4D8DD" />
              ))}
            </g>
          )}

          {style === 'denim_shirts_enquiry' && (
            <g>
              {/* Short/relaxed boxy sleeves */}
              <path d="M64 52 L24 88 L42 132 L68 112 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              <path d="M156 52 L196 88 L178 132 L152 112 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              {/* Relaxed shirt torso */}
              <path d="M64 52 L88 40 H132 L156 52 L158 214 Q110 222 62 214 Z" fill={palette.fillA} stroke={palette.stitch} strokeWidth="1.2" />
              {/* Collar */}
              <path d="M88 40 L110 60 L78 70 L74 46 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              <path d="M132 40 L110 60 L142 70 L146 46 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.2" />
              {/* Yoke line */}
              <path d="M64 78 H156" stroke={palette.stitch} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.65" />
              {/* Placket */}
              <line x1="110" y1="60" x2="110" y2="217" stroke={palette.stitch} strokeWidth="1.2" strokeDasharray="3 2.5" />
              {/* Two utility pockets */}
              <path d="M72 98 H100 V132 L86 139 L72 132 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.1" />
              <path d="M120 98 H148 V132 L134 139 L120 132 Z" fill={palette.fillB} stroke={palette.stitch} strokeWidth="1.1" />
              {/* Buttons */}
              {[80, 108, 136, 164, 192].map((y) => (
                <circle key={y} cx="110" cy={y} r="2.8" fill="#D4D8DD" />
              ))}
            </g>
          )}
        </svg>
      </div>

      {/* Quiet bottom specification */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] text-[#A5A5A5] border-t border-white/[0.08] pt-3">
        <span className="truncate">{palette.spec}</span>
        <span className="font-mono shrink-0 text-white/70">Draft</span>
      </div>
    </div>
  );
}
