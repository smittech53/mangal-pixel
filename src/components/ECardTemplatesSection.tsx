import React, { useState, useMemo } from 'react';
import {
  Instagram,
  Eye,
  Copy,
  Check,
  X,
  Sparkles,
  MailOpen,
  ExternalLink,
} from 'lucide-react';
import {
  ECARD_CATEGORIES,
  ECARD_TEMPLATES,
  ECardTemplate,
  ECardTemplateCategory,
} from '../data/weddingData';
import {
  ArtImage,
  LotusPixelDivider,
  RoyalArchCrest,
  RoyalCornerOrnament,
} from './BrandMotifs';

const INSTAGRAM_DM_URL = 'https://ig.me/m/mangalpixel';

function buildInstagramDmMessage(template: ECardTemplate, customNames?: string, customDate?: string) {
  const namesPart = customNames?.trim() ? ` for ${customNames.trim()}` : '';
  const datePart = customDate?.trim() ? ` (${customDate.trim()})` : '';
  return `Hi Mangal Pixel! I love E-Card Template ${template.code} — "${template.title}"${namesPart}${datePart}. Please share customization details.`;
}

interface CardVisualProps {
  template: ECardTemplate;
  coupleNames?: string;
  dateLine?: string;
  size?: 'grid' | 'modal';
}

const ECardVisual: React.FC<CardVisualProps> = ({
  template,
  coupleNames,
  dateLine,
  size = 'grid',
}) => {
  const activeNames = coupleNames?.trim() || template.coupleNames;
  const activeDate = dateLine?.trim() || template.dateLine;
  const isLightCenter = template.textTone === 'maroon-on-light';
  const isPhotoScrim = template.textTone === 'photo-scrim';

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1E050A] select-none">
      <ArtImage
        src={template.image}
        alt={`${template.title} (${template.code}) wedding e-card template`}
        className="w-full h-full object-cover"
        fallbackTitle={template.title}
      />

      {/* Contrast scrim strictly where artwork is full photography */}
      {isPhotoScrim && (
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E050A]/90 via-[#1E050A]/45 to-[#1E050A]/35" />
      )}

      {/* Subtle radial glow for dark arch frames so gold lettering stays razor-sharp */}
      {template.textTone === 'gold-on-dark' && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 54%, rgba(12,6,8,0.42) 0%, rgba(12,6,8,0.12) 48%, transparent 72%)',
          }}
        />
      )}

      {/* Positioned Calligraphic Text Inside Each Card's Arch */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center text-center ${template.contentInsetClass}`}
      >
        <p
          className={`font-semibold tracking-[0.18em] leading-snug ${
            size === 'modal' ? 'text-[10px] sm:text-[11px]' : 'text-[8.5px] sm:text-[9.5px]'
          } ${isLightCenter ? 'text-[#8A6914]' : 'text-[#F3D98B]'}`}
        >
          {template.blessingLine}
        </p>

        <p
          className={`mt-1.5 leading-snug max-w-[95%] ${
            size === 'modal' ? 'text-[11px] sm:text-xs' : 'text-[9.5px] sm:text-[10px]'
          } ${isLightCenter ? 'text-[#5C453E]' : 'text-[#FAF5EC]/88'}`}
        >
          {template.parentsLine}
        </p>

        <h4
          className={`font-serif font-semibold leading-[1.06] mt-2 ${
            size === 'modal' ? 'text-[28px] sm:text-[34px]' : 'text-[22px] sm:text-[26px]'
          } ${isLightCenter ? 'text-[#4A0E17]' : 'text-[#FAF0D1] drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]'}`}
        >
          {activeNames}
        </h4>

        <div
          className={`my-2 h-px w-9 ${isLightCenter ? 'bg-[#B58E24]/70' : 'bg-[#D4AF37]/80'}`}
        />

        <p
          className={`font-medium leading-tight ${
            size === 'modal' ? 'text-xs sm:text-[13px]' : 'text-[10px] sm:text-[11px]'
          } ${isLightCenter ? 'text-[#2A1612]' : 'text-[#FAF5EC]'}`}
        >
          {activeDate}
        </p>

        <p
          className={`mt-0.5 leading-tight ${
            size === 'modal' ? 'text-[11px]' : 'text-[9px] sm:text-[10px]'
          } ${isLightCenter ? 'text-[#664C44]' : 'text-[#F3D98B]/92'}`}
        >
          {template.venueLine}
        </p>
      </div>
    </div>
  );
};

export const ECardTemplatesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ECardTemplateCategory>('all');
  const [activeTemplate, setActiveTemplate] = useState<ECardTemplate | null>(null);
  const [customNames, setCustomNames] = useState('');
  const [customDate, setCustomDate] = useState('');
  const [envelopeSealed, setEnvelopeSealed] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'all') return ECARD_TEMPLATES;
    return ECARD_TEMPLATES.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const copyTemplateDm = async (
    template: ECardTemplate,
    names?: string,
    date?: string
  ) => {
    const text = buildInstagramDmMessage(template, names, date);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be restricted in some sandboxed contexts; still give positive feedback
    }
    setCopiedCode(template.code);
    showToast(`Copied "${template.code}" DM message — paste directly in @mangalpixel Instagram DM!`);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === template.code ? null : prev));
    }, 2600);
  };

  const openPreview = (template: ECardTemplate) => {
    setActiveTemplate(template);
    setCustomNames('');
    setCustomDate('');
    setEnvelopeSealed(false);
  };

  return (
    <section
      id="templates"
      className="relative py-20 sm:py-26 bg-silk-paper border-b border-[#D4AF37]/35 scroll-mt-16"
    >
      {/* Floating Top Toast when customer copies a Template Code */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-5 py-3 rounded-full bg-[#22060B] text-[#FAF0D1] border border-[#D4AF37]/65 shadow-[0_14px_40px_rgba(0,0,0,0.4)] text-xs font-medium flex items-center gap-2 animate-fade-in-scale"
        >
          <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Ceremonial Catalog Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="flex justify-center mb-2">
            <RoyalArchCrest className="w-40 h-7" color="#B58E24" />
          </div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6914] uppercase mb-2.5">
            E-Card &amp; E-Kankotri Template Library
          </p>
          <h2
            className="font-serif text-3xl sm:text-[48px] font-semibold leading-[1.06] text-[#4A0E17]"
            style={{ textWrap: 'balance' }}
          >
            Choose Your E-Card Template &amp; DM the Code on Instagram.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#664C44] leading-relaxed">
            Preview any template below, test your own couple names on the card, and send us the
            template code (like <span className="font-semibold text-[#4A0E17]">MP-01</span>) in our
            Instagram DM <span className="font-semibold text-[#4A0E17]">@mangalpixel</span> — we
            customize it with your family details in 2–3 days.
          </p>

          {/* Quiet Unboxed 3-Step Micro-Guide */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#8A6914]">
            <span>1. Tap any E-Card to preview</span>
            <span aria-hidden="true">·</span>
            <span>2. Copy its Template Code</span>
            <span aria-hidden="true">·</span>
            <span>3. Paste in @mangalpixel Instagram DM</span>
          </div>

          <LotusPixelDivider className="mt-6" />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Filter E-Card templates by ceremony style"
            className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/40 shadow-[0_6px_22px_rgba(74,14,23,0.06)]"
          >
            {ECARD_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#4A0E17] text-[#FAF0D1] shadow-sm'
                      : 'text-[#664C44] hover:text-[#4A0E17] hover:bg-[#FBF5E9]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column E-Card Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredTemplates.map((template) => {
            const isCopied = copiedCode === template.code;
            return (
              <article
                key={template.id}
                className="group relative rounded-[1.5rem] bg-[#FFFDF9] border border-[#D4AF37]/45 p-3.5 shadow-[0_14px_38px_rgba(74,14,23,0.07)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-[0_24px_54px_rgba(74,14,23,0.13)]"
              >
                <div>
                  {/* Clickable Card Artwork Preview */}
                  <button
                    type="button"
                    onClick={() => openPreview(template)}
                    aria-label={`Preview ${template.title} template ${template.code}`}
                    className="relative block w-full rounded-2xl overflow-hidden border border-[#D4AF37]/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                      <ECardVisual template={template} size="grid" />
                    </div>

                    {/* Subtle hover preview affordance */}
                    <div className="absolute inset-0 bg-[#22060B]/0 group-hover:bg-[#22060B]/28 transition-colors duration-200 flex items-end justify-center pb-4">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#22060B]/92 text-[#FAF0D1] border border-[#D4AF37]/60 text-xs font-semibold shadow-lg">
                        <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Preview &amp; Try Your Names
                      </span>
                    </div>
                  </button>

                  {/* Unboxed Editorial Template Metadata */}
                  <div className="px-2 pt-4 pb-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-[#8A6914]">
                        <span className="font-mono tracking-wide text-[#4A0E17] font-bold">
                          {template.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{template.categoryLabel}</span>
                      </div>
                      <span className="font-serif text-base font-semibold text-[#4A0E17] tabular-nums">
                        From {template.price}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-[23px] font-semibold text-[#2A1612] leading-snug">
                      {template.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#664C44]">{template.tradition}</p>
                  </div>
                </div>

                {/* Dual Action Bar: Preview + Direct Instagram DM */}
                <div className="px-2 pt-3 pb-1.5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openPreview(template)}
                    className="flex-1 py-2.5 px-3 rounded-full text-xs font-semibold text-[#4A0E17] border border-[#4A0E17]/25 hover:border-[#D4AF37] hover:bg-[#FBF5E9] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#8A6914]" />
                    Preview
                  </button>

                  <a
                    href={INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => copyTemplateDm(template)}
                    className="flex-[1.35] py-2.5 px-3.5 rounded-full text-xs font-semibold text-[#FAF0D1] bg-[#4A0E17] hover:bg-[#34080F] border border-[#D4AF37]/45 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F3D98B]" />
                        Code Copied!
                      </>
                    ) : (
                      <>
                        <Instagram className="w-3.5 h-3.5 text-[#D4AF37]" />
                        DM {template.code}
                      </>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* FULLSCREEN INTERACTIVE E-CARD PREVIEW + LIVE PERSONALIZER MODAL   */}
      {/* ================================================================= */}
      {activeTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview E-Card Template ${activeTemplate.code}`}
          onClick={() => setActiveTemplate(null)}
          className="fixed inset-0 z-50 bg-[#180307]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto demo-scroll rounded-[1.75rem] bg-[#FBF5E9] text-[#2A1612] border-2 border-[#D4AF37]/60 shadow-[0_32px_96px_rgba(0,0,0,0.65)] animate-fade-in-scale"
          >
            <RoyalCornerOrnament position="tl" color="#C9A24B" />
            <RoyalCornerOrnament position="br" color="#C9A24B" />

            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setActiveTemplate(null)}
              aria-label="Close template preview"
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#22060B] hover:bg-[#3A0A13] text-[#FAF0D1] border border-[#D4AF37]/50 flex items-center justify-center cursor-pointer shadow-md"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-8 items-center">
              {/* Left: Crisp Interactive E-Card Preview Frame */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <div className="relative w-full max-w-[360px] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/55 shadow-[0_22px_54px_rgba(34,6,11,0.28)]">
                  <ECardVisual
                    template={activeTemplate}
                    coupleNames={customNames}
                    dateLine={customDate}
                    size="modal"
                  />

                  {/* Interactive Tap-to-Open Royal Envelope Reveal Simulation */}
                  {envelopeSealed && (
                    <button
                      type="button"
                      onClick={() => setEnvelopeSealed(false)}
                      className="absolute inset-0 z-20 bg-gradient-to-b from-[#3A0912] via-[#26060C] to-[#1A0408] flex flex-col items-center justify-center p-6 text-center cursor-pointer animate-fade-in-scale"
                    >
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F3D98B] via-[#D4AF37] to-[#B58E24] text-[#22060B] shadow-[0_0_32px_rgba(212,175,55,0.5)] flex flex-col items-center justify-center mb-4 border-2 border-[#FAF0D1]/70">
                        <MailOpen className="w-7 h-7" />
                      </div>
                      <p className="text-[11px] tracking-[0.22em] text-[#F3D98B] uppercase font-semibold">
                        SHUBH VIVAH INVITATION
                      </p>
                      <p className="font-serif text-3xl text-[#FAF5EC] font-semibold mt-1">
                        {customNames.trim() || activeTemplate.coupleNames}
                      </p>
                      <span className="mt-5 px-5 py-2 rounded-full bg-[#D4AF37] text-[#22060B] text-xs font-semibold">
                        Tap Wax Seal to Open E-Card
                      </span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setEnvelopeSealed((prev) => !prev)}
                  className="mt-3.5 text-xs font-semibold text-[#4A0E17] hover:text-[#8A6914] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B58E24]" />
                  {envelopeSealed
                    ? 'Open Invitation Card'
                    : 'Preview Royal Envelope Opening Effect'}
                </button>
              </div>

              {/* Right: Live Name Tester & 1-Tap Instagram DM Ordering */}
              <div className="lg:col-span-6 space-y-5">
                <div className="border-b border-[#D4AF37]/30 pb-4">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#8A6914] mb-1">
                    <span className="font-mono text-sm font-bold text-[#4A0E17]">
                      Template Code: {activeTemplate.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTemplate.categoryLabel}</span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#4A0E17] leading-tight">
                    {activeTemplate.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#664C44]">
                    {activeTemplate.tradition} · Starting from{' '}
                    <span className="font-semibold text-[#4A0E17]">{activeTemplate.price}</span>{' '}
                    (customized with your wording, language &amp; Google Maps link).
                  </p>
                </div>

                {/* Live Personalization Inputs */}
                <div className="rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/35 p-4 space-y-3">
                  <p className="text-xs font-semibold text-[#4A0E17]">
                    Try Your Names Live on This E-Card
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="preview-couple-names"
                        className="block text-[11px] font-medium text-[#664C44] mb-1"
                      >
                        Couple Names
                      </label>
                      <input
                        id="preview-couple-names"
                        type="text"
                        value={customNames}
                        onChange={(e) => setCustomNames(e.target.value)}
                        placeholder={activeTemplate.coupleNames}
                        className="w-full px-3 py-2 rounded-lg bg-[#FBF5E9] border border-[#4A0E17]/18 text-xs text-[#2A1612] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="preview-wedding-date"
                        className="block text-[11px] font-medium text-[#664C44] mb-1"
                      >
                        Wedding Date
                      </label>
                      <input
                        id="preview-wedding-date"
                        type="text"
                        value={customDate}
                        onChange={(e) => setCustomDate(e.target.value)}
                        placeholder={activeTemplate.dateLine}
                        className="w-full px-3 py-2 rounded-lg bg-[#FBF5E9] border border-[#4A0E17]/18 text-xs text-[#2A1612] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>

                {/* Ready-to-Send Instagram DM Preview Box */}
                <div className="rounded-2xl bg-[#22060B] text-[#FAF5EC] border border-[#D4AF37]/40 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold tracking-wider text-[#F3D98B] uppercase">
                      Ready Instagram DM Message
                    </span>
                    <span className="text-[#FAF5EC]/70">@mangalpixel</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#FAF5EC]/90">
                    {buildInstagramDmMessage(activeTemplate, customNames, customDate)}
                  </p>
                </div>

                {/* Action Buttons: Copy Message + Open Instagram DM */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => copyTemplateDm(activeTemplate, customNames, customDate)}
                    className="flex-1 py-3.5 px-5 rounded-full text-xs sm:text-sm font-semibold text-[#22060B] bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#E6B83C] hover:brightness-105 inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(212,175,55,0.3)] transition-all whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4 shrink-0" />
                    Send {activeTemplate.code} in Instagram DM
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => copyTemplateDm(activeTemplate, customNames, customDate)}
                    className="py-3.5 px-4 rounded-full text-xs font-semibold text-[#4A0E17] border border-[#4A0E17]/30 hover:border-[#D4AF37] hover:bg-white inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedCode === activeTemplate.code ? (
                      <>
                        <Check className="w-4 h-4 text-[#8A6914]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Code
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-[#664C44] text-center sm:text-left">
                  Tapping the gold button automatically copies Template{' '}
                  <span className="font-semibold text-[#4A0E17]">{activeTemplate.code}</span> so you
                  can simply paste &amp; send in our Instagram DM.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
