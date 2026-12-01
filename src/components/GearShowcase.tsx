import React from 'react';
import {ExternalLink, Info} from 'lucide-react';
import {buildAmazonEsAffiliateUrl} from '../config/affiliate';
import type {UiStrings} from '../i18n/ui';

interface ProductThumbnailProps {
  id: string;
}

const ProductThumbnail: React.FC<ProductThumbnailProps> = ({id}) => {
  switch (id) {
    case 'gear-powerbank':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect x="14" y="8" width="36" height="48" rx="6" fill="#0F172A" />
          <rect x="18" y="13" width="28" height="12" rx="2" fill="#1E293B" />
          <rect x="21" y="17" width="14" height="4" rx="1" fill="#10B981" />
          <circle cx="40" cy="19" r="2.2" fill="#38BDF8" />
          <rect x="22" y="34" width="20" height="4" rx="1.5" fill="#475569" />
          <path d="M33 39 L28 46 H33 L31 52 L37 44 H32 Z" fill="#F59E0B" />
        </svg>
      );
    case 'gear-starter':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect x="10" y="16" width="44" height="32" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="15" y="21" width="18" height="10" rx="2" fill="#0F172A" />
          <text x="24" y="29" textAnchor="middle" fontSize="7" fontWeight="700" fill="#38BDF8" fontFamily="monospace">
            12V
          </text>
          <circle cx="43" cy="26" r="5" fill="#DC2626" />
          <rect x="15" y="36" width="12" height="5" rx="1.5" fill="#DC2626" />
          <rect x="31" y="36" width="12" height="5" rx="1.5" fill="#334155" />
          <path d="M46 40 L54 49" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'gear-headlamp':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
          <path d="M12 28 C12 18 52 18 52 28" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <rect x="18" y="23" width="28" height="18" rx="5" fill="#0F172A" />
          <circle cx="32" cy="32" r="6" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2" />
          <path d="M25 46 L21 54 M32 46 L32 56 M39 46 L43 54" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'gear-surge':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect x="8" y="20" width="48" height="24" rx="4" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
          <circle cx="20" cy="32" r="5" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <circle cx="18.5" cy="32" r="1" fill="#0F172A" />
          <circle cx="21.5" cy="32" r="1" fill="#0F172A" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <circle cx="30.5" cy="32" r="1" fill="#0F172A" />
          <circle cx="33.5" cy="32" r="1" fill="#0F172A" />
          <rect x="42" y="27" width="8" height="10" rx="2" fill="#DC2626" />
          <rect x="13" y="44" width="6" height="8" rx="1" fill="#334155" />
        </svg>
      );
    case 'gear-ifak':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect x="10" y="16" width="44" height="34" rx="6" fill="#DC2626" />
          <path d="M24 16 V12 C24 10 26 9 28 9 H36 C38 9 40 10 40 12 V16" fill="none" stroke="#991B1B" strokeWidth="3" />
          <rect x="29" y="23" width="6" height="20" rx="1.5" fill="#FFFFFF" />
          <rect x="22" y="30" width="20" height="6" rx="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'gear-radio':
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
          <line x1="18" y1="18" x2="46" y2="8" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="10" y="18" width="44" height="32" rx="6" fill="#B91C1C" />
          <rect x="15" y="23" width="20" height="10" rx="2" fill="#0F172A" />
          <text x="25" y="31" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#10B981" fontFamily="monospace">
            FM/SOS
          </text>
          <circle cx="43" cy="29" r="5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="15" y="37" width="34" height="7" rx="2" fill="#7F1D1D" />
        </svg>
      );
  }
};

interface GearShowcaseProps {
  ui: UiStrings;
}

export const GearShowcase: React.FC<GearShowcaseProps> = ({ui}) => {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{ui.gear.sectionTitle}</h2>
          <p className="text-sm text-slate-600 mt-1">{ui.gear.sectionSubtitle}</p>
        </div>
        <span className="text-xs text-slate-500">{ui.gear.priceDisclaimer}</span>
      </div>

      {/* Legal Amazon Spain Associates Affiliate Disclosure */}
      <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>{ui.gear.disclosure}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ui.gear.items.map((item) => {
          const affiliateHref = buildAmazonEsAffiliateUrl(item.url);
          return (
            <article
              key={item.id}
              className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between bg-slate-50/40 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="bg-white border border-slate-200 rounded-lg p-2 shrink-0 flex items-center justify-center">
                  <ProductThumbnail id={item.id} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                    <span className="truncate">{ui.categories[item.category]}</span>
                    <span className="font-mono font-bold tabular-nums text-emerald-700 shrink-0">
                      {item.priceHint}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-600 mt-1">{item.spec}</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">{item.reason}</p>

              <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-slate-800 tabular-nums">
                  {item.priceHint}
                </span>
                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{ui.gear.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
