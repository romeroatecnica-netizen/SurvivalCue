import React, {useEffect, useState} from 'react';
import {Cookie, ShieldCheck, SlidersHorizontal, X} from 'lucide-react';
import {getRelativePageHref, type LangCode, type TrustPageId} from '../config/seo';
import type {ConsentBannerStrings} from '../data/trustPages';

export const CONSENT_STORAGE_KEY = 'survivalcue_consent_v1';

export interface StoredConsent {
  version: number;
  updatedAt: string;
  necessary: true;
  advertising: boolean;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __tcfapi?: (...args: unknown[]) => void;
  }
}

export function loadStoredConsent(): StoredConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (typeof parsed.advertising === 'boolean') {
      return {
        version: 1,
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
        necessary: true,
        advertising: parsed.advertising,
      };
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

export function syncGoogleConsentMode(advertisingGranted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    const gtagFn =
      window.gtag ||
      function (...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    const state = advertisingGranted ? 'granted' : 'denied';
    gtagFn('consent', 'update', {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  } catch {
    // Ignore Consent Mode edge errors
  }
}

interface ConsentBannerProps {
  lang: LangCode;
  copy: ConsentBannerStrings;
  preferencesOpen: boolean;
  onOpenPreferences: () => void;
  onClosePreferences: () => void;
  onNavigatePage: (page: TrustPageId) => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  lang,
  copy,
  preferencesOpen,
  onOpenPreferences,
  onClosePreferences,
  onNavigatePage,
}) => {
  const [stored, setStored] = useState<StoredConsent | null>(() => loadStoredConsent());
  const [adToggle, setAdToggle] = useState<boolean>(() => stored?.advertising ?? false);

  useEffect(() => {
    if (stored) {
      syncGoogleConsentMode(stored.advertising);
      setAdToggle(stored.advertising);
    }
  }, [stored]);

  const persistChoice = (advertising: boolean) => {
    const next: StoredConsent = {
      version: 1,
      updatedAt: new Date().toISOString(),
      necessary: true,
      advertising,
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
    syncGoogleConsentMode(advertising);
    setStored(next);
    onClosePreferences();
  };

  const showBanner = stored === null && !preferencesOpen;

  return (
    <>
      {showBanner && (
        <aside
          aria-label={copy.title}
          className="fixed bottom-3 inset-x-3 sm:inset-x-6 z-50 max-w-5xl mx-auto bg-white border border-slate-300 shadow-lg rounded-xl p-4 sm:p-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Cookie className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{copy.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{copy.summary}</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <a
                  href={getRelativePageHref(lang, 'cookies')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('cookies');
                  }}
                  className="text-emerald-700 hover:underline font-medium"
                >
                  {copy.learnMoreCookies}
                </a>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <a
                  href={getRelativePageHref(lang, 'privacy')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('privacy');
                  }}
                  className="text-emerald-700 hover:underline font-medium"
                >
                  {copy.learnMorePrivacy}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenPreferences}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{copy.configure}</span>
              </button>
              <button
                type="button"
                onClick={() => persistChoice(false)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.rejectNonEssential}
              </button>
              <button
                type="button"
                onClick={() => persistChoice(true)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.acceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      {preferencesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-5 sm:p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                <h2 id="consent-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
                  {copy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClosePreferences}
                aria-label={copy.closeLabel}
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{copy.tcfNote}</p>

            <div className="space-y-3">
              <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{copy.necessaryTitle}</span>
                  <span className="text-xs font-semibold text-emerald-700">
                    {copy.alwaysActive}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{copy.necessaryDesc}</p>
              </div>

              <div className="border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="consent-ads-toggle"
                    className="text-sm font-bold text-slate-900 cursor-pointer"
                  >
                    {copy.advertisingTitle}
                  </label>
                  <input
                    id="consent-ads-toggle"
                    type="checkbox"
                    checked={adToggle}
                    onChange={(e) => setAdToggle(e.target.checked)}
                    className="w-4 h-4 accent-emerald-700 cursor-pointer shrink-0"
                  />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{copy.advertisingDesc}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-3 text-xs">
                <a
                  href={getRelativePageHref(lang, 'cookies')}
                  onClick={(e) => {
                    e.preventDefault();
                    onClosePreferences();
                    onNavigatePage('cookies');
                  }}
                  className="text-emerald-700 hover:underline font-medium"
                >
                  {copy.learnMoreCookies}
                </a>
                <a
                  href={getRelativePageHref(lang, 'privacy')}
                  onClick={(e) => {
                    e.preventDefault();
                    onClosePreferences();
                    onNavigatePage('privacy');
                  }}
                  className="text-emerald-700 hover:underline font-medium"
                >
                  {copy.learnMorePrivacy}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => persistChoice(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.rejectNonEssential}
                </button>
                <button
                  type="button"
                  onClick={() => persistChoice(adToggle)}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.savePreferences}
                </button>
                <button
                  type="button"
                  onClick={() => persistChoice(true)}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.acceptAll}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
