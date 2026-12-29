import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { LotusPixelLogo } from './BrandMotifs';

interface NavbarProps {
  onBookDate: () => void;
}

const NAV_LINKS = [
  { label: 'Creations', href: '#creations' },
  { label: 'Templates', href: '#templates' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#packages' },
  { label: 'Journey', href: '#process' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookDate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#22060B]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-[0_8px_28px_rgba(18,3,6,0.4)]'
          : 'bg-[#22060B]/85 backdrop-blur-sm border-b border-[#D4AF37]/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
        >
          <LotusPixelLogo className="w-7 h-7 shrink-0" accentColor="#D4AF37" strokeColor="#FAF0D1" />
          <span className="font-serif text-xl sm:text-[23px] font-semibold tracking-[0.18em] text-[#FAF0D1]">
            MANGAL PIXEL
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FAF0D1]/85"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F3D98B] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Regal Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookDate}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#22060B] bg-gradient-to-r from-[#E6C155] via-[#D4AF37] to-[#E6C155] hover:brightness-105 rounded-full transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_4px_16px_rgba(212,175,55,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0D1]"
          >
            Book Your Invite
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#FAF0D1] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#22060B] border-b border-[#D4AF37]/30 px-5 py-5 animate-fade-in-scale">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium text-[#FAF0D1] hover:text-[#D4AF37] border-b border-[#D4AF37]/15 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDate();
            }}
            className="mt-4 w-full py-3 px-5 text-sm font-semibold text-[#22060B] bg-gradient-to-r from-[#E6C155] via-[#D4AF37] to-[#E6C155] rounded-full transition-colors cursor-pointer"
          >
            Book Your Invite
          </button>
        </div>
      )}
    </header>
  );
};
