import React, {useState} from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  getRelativePageHref,
  TRUST_PAGE_IDS,
  type LangCode,
  type TrustPageId,
} from '../config/seo';
import type {LocalizedTrustBundle} from '../data/trustPages';

interface TrustPageViewProps {
  page: TrustPageId;
  lang: LangCode;
  trust: LocalizedTrustBundle;
  onBackToSimulator: () => void;
  onSelectPage: (page: TrustPageId) => void;
  onOpenCookieSettings: () => void;
}

export const TrustPageView: React.FC<TrustPageViewProps> = ({
  page,
  lang,
  trust,
  onBackToSimulator,
  onSelectPage,
  onOpenCookieSettings,
}) => {
  const {nav, pages} = trust;

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState(pages.contact.topics[0] ?? '');
  const [contactMessage, setContactMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState<'idle' | 'error' | 'prepared'>('idle');
  const [copiedForm, setCopiedForm] = useState(false);

  const validateContact = () => {
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMsg = contactMessage.trim();
    return (
      trimmedName.length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) &&
      trimmedMsg.length >= 10
    );
  };

  const buildMailtoHref = () => {
    const subject = `[SurvivalCue] ${contactTopic || 'Consulta'} — ${contactName.trim()}`;
    const body = `${pages.contact.nameLabel}: ${contactName.trim()}\n${pages.contact.emailLabel}: ${contactEmail.trim()}\n${pages.contact.topicLabel}: ${contactTopic}\n\n${contactMessage.trim()}`;
    return `mailto:${pages.contact.emailAddress}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) {
      setFormFeedback('error');
      return;
    }
    setFormFeedback('prepared');
    window.location.href = buildMailtoHref();
  };

  const handleCopyInquiry = async () => {
    if (!validateContact()) {
      setFormFeedback('error');
      return;
    }
    const text = `To: ${pages.contact.emailAddress}\nSubject: [SurvivalCue] ${contactTopic} — ${contactName.trim()}\nFrom: ${contactName.trim()} <${contactEmail.trim()}>\n\n${contactMessage.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedForm(true);
      setFormFeedback('prepared');
      window.setTimeout(() => setCopiedForm(false), 3000);
    } catch {
      setFormFeedback('prepared');
    }
  };

  return (
    <section aria-label={pages[page].title} className="space-y-6">
      {/* Top Action & Sub-navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSimulator}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{nav.backToSimulator}</span>
        </button>

        <nav
          aria-label="Legal & Trust Pages"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
        >
          {TRUST_PAGE_IDS.map((id) => {
            const active = page === id;
            return (
              <a
                key={id}
                href={getRelativePageHref(lang, id)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPage(id);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {nav[id]}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Main Article Container */}
      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <header className="space-y-2 pb-5 border-b border-slate-100">
          <div className="text-xs text-slate-500">
            <span>bastelar.com</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>survivalcue.bastelar.com</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {nav.lastUpdatedLabel}: {nav.lastUpdatedDate}
            </span>
          </div>
          <h1
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{textWrap: 'balance'}}
          >
            {pages[page].title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {pages[page].subtitle}
          </p>
        </header>

        {/* ABOUT PAGE */}
        {page === 'about' && (
          <div className="space-y-7">
            {pages.about.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2.5 max-w-4xl">
                <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <section className="pt-4 border-t border-slate-100 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                {pages.about.verificationStepsTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pages.about.verificationSteps.map((item) => (
                  <div
                    key={item.step}
                    className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-1.5"
                  >
                    <div className="text-xs font-mono font-bold tabular-nums text-emerald-700">
                      {item.step}. {item.title}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* PRIVACY POLICY PAGE */}
        {page === 'privacy' && (
          <div className="space-y-6">
            {/* Highlighted Google AdSense & DoubleClick Clause */}
            <section className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <h2>{pages.privacy.adsenseCalloutTitle}</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {pages.privacy.adsenseCalloutBody}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-800 hover:underline"
                >
                  <span>{pages.privacy.adsSettingsLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-800 hover:underline"
                >
                  <span>{pages.privacy.aboutAdsLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>

            {pages.privacy.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2 max-w-4xl">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        )}

        {/* COOKIES POLICY PAGE */}
        {page === 'cookies' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs text-slate-700 max-w-2xl leading-relaxed">
                {trust.consent.tcfNote}
              </p>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{pages.cookies.manageButtonLabel}</span>
              </button>
            </div>

            {pages.cookies.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2 max-w-4xl">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="py-2.5 px-3 font-semibold">{pages.cookies.tableHeaders.name}</th>
                    <th className="py-2.5 px-3 font-semibold">{pages.cookies.tableHeaders.provider}</th>
                    <th className="py-2.5 px-3 font-semibold">{pages.cookies.tableHeaders.purpose}</th>
                    <th className="py-2.5 px-3 font-semibold">{pages.cookies.tableHeaders.duration}</th>
                    <th className="py-2.5 px-3 font-semibold">{pages.cookies.tableHeaders.category}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {pages.cookies.rows.map((row) => (
                    <tr key={row.name}>
                      <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">{row.provider}</td>
                      <td className="py-2.5 px-3">{row.purpose}</td>
                      <td className="py-2.5 px-3 whitespace-nowrap font-mono tabular-nums">
                        {row.duration}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">{row.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* LEGAL NOTICE PAGE */}
        {page === 'legal' && (
          <div className="space-y-6">
            <section className="border border-slate-200 rounded-xl p-5 bg-slate-50/60 space-y-3">
              <h2 className="text-base font-bold text-slate-900">{pages.legal.identityTitle}</h2>
              <dl className="divide-y divide-slate-200 text-xs sm:text-sm">
                {pages.legal.identityItems.map((item) => (
                  <div
                    key={item.label}
                    className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                  >
                    <dt className="font-semibold text-slate-700">{item.label}</dt>
                    <dd className="sm:col-span-2 text-slate-900">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {pages.legal.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2 max-w-4xl">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        )}

        {/* CONTACT PAGE */}
        {page === 'contact' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-5">
              <section className="border border-slate-200 rounded-xl p-5 bg-slate-50/60 space-y-3">
                <h2 className="text-base font-bold text-slate-900">
                  {pages.contact.directEmailTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pages.contact.directEmailDesc}
                </p>
                <a
                  href={`mailto:${pages.contact.emailAddress}?subject=${encodeURIComponent(
                    '[SurvivalCue] Consulta / Inquiry'
                  )}`}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{pages.contact.emailAddress}</span>
                </a>
                <p className="text-xs text-slate-500">{pages.contact.responseTimeNote}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-slate-900">
                  {pages.contact.reasonsTitle}
                </h2>
                <div className="space-y-2.5">
                  {pages.contact.reasons.map((reason, idx) => (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-lg p-3.5 space-y-1"
                    >
                      <h3 className="text-xs font-bold text-slate-900">{reason.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{reason.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="border border-slate-200 rounded-xl p-5 space-y-4 bg-white"
              >
                <h2 className="text-base font-bold text-slate-900">{pages.contact.formTitle}</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      {pages.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={pages.contact.namePlaceholder}
                      required
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      {pages.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={pages.contact.emailPlaceholder}
                      required
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
                    {pages.contact.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                  >
                    {pages.contact.topics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    {pages.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={pages.contact.messagePlaceholder}
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                  />
                </div>

                {formFeedback === 'error' && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {pages.contact.validationError}
                  </p>
                )}

                {formFeedback === 'prepared' && (
                  <p className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    {pages.contact.sentNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{pages.contact.sendMailtoBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedForm ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedForm ? pages.contact.copiedConfirmation : pages.contact.copyMessageBtn}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </article>
    </section>
  );
};
