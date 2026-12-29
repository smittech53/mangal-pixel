import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { LotusPixelLogo } from './BrandMotifs';

interface FooterProps {
  onBookDate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookDate }) => {
  return (
    <footer className="bg-[#1E050A] text-[#FAF5EC] border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/15">
          {/* Brand Column */}
          <div className="md:col-span-6 max-w-md">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <LotusPixelLogo
                className="w-7 h-7"
                accentColor="#D4AF37"
                strokeColor="#F7E8BA"
              />
              <span className="font-serif text-2xl font-semibold tracking-[0.16em] text-[#FAF5EC]">
                MANGAL PIXEL
              </span>
            </a>

            <p className="mt-4 font-serif italic text-lg text-[#F7E8BA]/90 leading-relaxed">
              &ldquo;Where timeless Indian traditions meet modern digital experiences.&rdquo;
            </p>

            <p className="mt-3 text-xs leading-relaxed text-[#FAF5EC]/70">
              Boutique Indian wedding studio crafting custom Wedding Invitation Websites,
              9:16 Wedding Invitation Videos, and Designer E-Cards &amp; E-Kankotri.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF5EC]/80">
              {[
                { label: 'Creations', href: '#creations' },
                { label: 'E-Card Templates', href: '#templates' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Pricing', href: '#packages' },
                { label: 'Journey', href: '#process' },
                { label: 'FAQ', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F3D98B] transition-colors"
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
                className="inline-flex items-center gap-2 text-sm text-[#FAF5EC]/85 hover:text-[#F3D98B] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
                <span>@mangalpixel</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <div>
                <button
                  type="button"
                  onClick={onBookDate}
                  className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-semibold text-[#22060B] bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#E6B83C] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  Book Your Invite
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
