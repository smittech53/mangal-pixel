import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { LotusPixelLogo } from './BrandMotifs';

interface FooterProps {
  onBookDate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookDate }) => {
  return (
    <footer className="bg-[#24060B] text-[#FDF8F0] border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/15">
          {/* Brand Column */}
          <div className="md:col-span-6 max-w-md">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <LotusPixelLogo
                className="w-7 h-7"
                accentColor="#D4AF37"
                strokeColor="#F3E5AB"
              />
              <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#FDF8F0]">
                MANGAL PIXEL
              </span>
            </a>

            <p className="mt-4 font-serif italic text-lg text-[#F3E5AB]/90 leading-relaxed">
              &ldquo;Where timeless Indian traditions meet modern digital experiences.&rdquo;
            </p>

            <p className="mt-3 text-xs leading-relaxed text-[#FDF8F0]/70">
              Boutique digital wedding studio crafting custom interactive Indian wedding websites,
              bespoke ceremony artwork, and guest concierge links for couples across India and
              worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#FDF8F0]/80">
              {[
                { label: 'Features', href: '#features' },
                { label: 'Live Demo', href: '#live-demo' },
                { label: 'Packages', href: '#packages' },
                { label: 'How It Works', href: '#process' },
                { label: 'FAQ', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F3E5AB] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37] mb-4">
              Studio Inquiries
            </p>
            <div className="space-y-3">
              <a
                href="https://instagram.com/mangalpixel"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#FDF8F0]/85 hover:text-[#F3E5AB] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
                <span>@mangalpixel</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <div>
                <button
                  type="button"
                  onClick={onBookDate}
                  className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold text-[#24060B] bg-[#D4AF37] hover:bg-[#C39E2C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Your Wedding Date
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FDF8F0]/60">
          <p>© 2026 Mangal Pixel. All rights reserved.</p>
          <p>Crafted with warmth for Pan-India &amp; NRI Weddings</p>
        </div>
      </div>
    </footer>
  );
};
