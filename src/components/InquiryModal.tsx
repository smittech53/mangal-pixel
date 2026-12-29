import React, { useState, useEffect } from 'react';
import {
  X,
  MessageCircle,
  Check,
  Copy,
  ExternalLink,
  CheckCircle2,
  Calendar,
  MapPin,
} from 'lucide-react';
import { PRICING_TIERS } from '../data/weddingData';
import { LotusPixelLogo } from './BrandMotifs';

interface InquiryModalProps {
  isOpen: boolean;
  initialPackage: string;
  initialNote?: string;
  onClose: () => void;
}

const WHATSAPP_NUMBER = '919820412345';

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  initialPackage,
  initialNote = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [city, setCity] = useState('');
  const [eventCount, setEventCount] = useState('3–4 Events');
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage || 'Wedding Invitation Website'
  );
  const [notes, setNotes] = useState(initialNote);
  const [formError, setFormError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialPackage) {
      setSelectedPackage(initialPackage);
    }
  }, [initialPackage]);

  useEffect(() => {
    if (isOpen) {
      setNotes(initialNote);
    }
  }, [isOpen, initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your name or couple names.');
      return;
    }
    if (!weddingDate.trim()) {
      setFormError('Please share your approximate wedding month or date.');
      return;
    }
    if (!city.trim()) {
      setFormError('Please enter your wedding city or destination.');
      return;
    }

    setFormError('');

    const messageLines = [
      'Namaste Mangal Pixel Team!',
      '',
      'I would love to book a custom wedding website / e-invite:',
      `• Name / Couple: ${name.trim()}`,
      `• Wedding Date / Month: ${weddingDate.trim()}`,
      `• City / Venue: ${city.trim()}`,
      `• Number of Events: ${eventCount}`,
      `• Package Interested In: ${selectedPackage}`,
      ...(notes.trim() ? [`• Notes: ${notes.trim()}`] : []),
    ];

    const formattedMessage = messageLines.join('\n');
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setSubmittedPayload({
      message: formattedMessage,
      whatsappUrl,
    });
  };

  const handleCopyDetails = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedPayload(null);
    setFormError('');
    setCopied(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A0408]/70 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto demo-scroll rounded-2xl bg-[#FDF8F0] text-[#2C1E1A] border border-[#D4AF37]/45 shadow-[0_28px_80px_rgba(0,0,0,0.45)] animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#24060B] text-[#FDF8F0] px-6 py-5 border-b border-[#D4AF37]/25 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <LotusPixelLogo className="w-7 h-7 shrink-0" accentColor="#D4AF37" strokeColor="#F3E5AB" />
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#D4AF37]">
                MANGAL PIXEL STUDIO BRIEF
              </p>
              <h3 id="inquiry-modal-title" className="font-serif text-2xl font-semibold leading-tight">
                {submittedPayload ? 'Inquiry Ready for WhatsApp' : 'Reserve Your Wedding Slot'}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close booking modal"
            className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-[#F3E5AB] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7">
          {submittedPayload ? (
            <div className="text-center space-y-5 animate-fade-in-scale">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#8A6914]">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <h4 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#4A0E17]">
                  Redirecting to Mangal Pixel on WhatsApp...
                </h4>
                <p className="mt-2 text-sm text-[#62504A] leading-relaxed">
                  Your wedding brief is pre-filled and ready. Tap below to open WhatsApp directly
                  with our studio coordinator, or copy your details.
                </p>
              </div>

              {/* Clean Preview of Pre-filled Brief */}
              <div className="text-left rounded-xl bg-white border border-[#4A0E17]/12 p-4 text-xs leading-relaxed text-[#2C1E1A] whitespace-pre-line font-sans">
                {submittedPayload.message}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={submittedPayload.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold text-[#24060B] bg-[#D4AF37] hover:bg-[#C39E2C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue to WhatsApp
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-[#4A0E17] border border-[#4A0E17]/25 hover:bg-[#4A0E17]/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#8A6914]" />
                      Copied Details
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Details
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedPayload(null)}
                className="text-xs font-medium text-[#62504A] hover:text-[#4A0E17] underline underline-offset-4 cursor-pointer"
              >
                Edit Wedding Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs sm:text-sm text-[#62504A] leading-relaxed">
                Share a few quick details and we will prepare a pre-filled WhatsApp brief so our
                lead designer can respond with sample links and availability.
              </p>

              {formError && (
                <div
                  role="alert"
                  className="px-3.5 py-2.5 rounded-lg bg-[#4A0E17]/8 border border-[#4A0E17]/25 text-xs font-medium text-[#4A0E17]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="inq-name" className="block text-xs font-semibold text-[#2C1E1A] mb-1.5">
                  Your Name / Couple Names *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rohan & Meera"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#4A0E17]/18 text-sm text-[#2C1E1A] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-date"
                    className="block text-xs font-semibold text-[#2C1E1A] mb-1.5"
                  >
                    Wedding Month / Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#8A6914] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="inq-date"
                      type="text"
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      placeholder="e.g., Feb 2027"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-white border border-[#4A0E17]/18 text-sm text-[#2C1E1A] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-city"
                    className="block text-xs font-semibold text-[#2C1E1A] mb-1.5"
                  >
                    Wedding City *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#8A6914] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="inq-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Udaipur / Mumbai"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-white border border-[#4A0E17]/18 text-sm text-[#2C1E1A] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-events"
                    className="block text-xs font-semibold text-[#2C1E1A] mb-1.5"
                  >
                    Number of Events
                  </label>
                  <select
                    id="inq-events"
                    value={eventCount}
                    onChange={(e) => setEventCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#4A0E17]/18 text-sm text-[#2C1E1A] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="1–2 Events">1–2 Events</option>
                    <option value="3–4 Events">3–4 Events</option>
                    <option value="5+ Events (Destination)">5+ Events (Destination)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-package"
                    className="block text-xs font-semibold text-[#2C1E1A] mb-1.5"
                  >
                    Preferred Package
                  </label>
                  <select
                    id="inq-package"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#4A0E17]/18 text-sm text-[#2C1E1A] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {PRICING_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.name}>
                        {tier.name} (From {tier.price})
                      </option>
                    ))}
                    <option value="Wedding Invitation Video Only">
                      Wedding Invitation Video Only (Custom Quote)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-notes"
                  className="block text-xs font-semibold text-[#2C1E1A] mb-1.5"
                >
                  Aesthetic Vibe or Special Requests (Optional)
                </label>
                <textarea
                  id="inq-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Royal velvet E-Kankotri in Gujarati, or 9:16 Save-the-Date video..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#4A0E17]/18 text-sm text-[#2C1E1A] focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl text-sm font-semibold text-[#F3E5AB] bg-[#4A0E17] hover:bg-[#380910] border border-[#D4AF37]/40 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                Generate WhatsApp Brief
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
