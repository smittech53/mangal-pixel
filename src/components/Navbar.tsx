import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { LotusPixelLogo } from './BrandMotifs';

interface NavbarProps {
  onBookDate: () => void;
}

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Live Demo', href: '#live-demo' },
  { label: 'Packages', href: '#packages' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookDate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FDF8F0]/90 backdrop-blur-md border-b border-[#4A0E17]/10 shadow-[0_1px_12px_rgba(74,14,23,0.05)]'
          : 'bg-[#FDF8F0]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
        >
          <LotusPixelLogo className="w-7 h-7 shrink-0" accentColor="#D4AF37" strokeColor="#4A0E17" />
          <span className="font-serif text-xl sm:text-[22px] font-semibold tracking-[0.14em] text-[#4A0E17]">
            MANGAL PIXEL
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2C1E1A]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#4A0E17] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookDate}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#F3E5AB] bg-[#4A0E17] hover:bg-[#380910] border border-[#D4AF37]/40 rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF8F0]"
          >
            Book Your Date
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#4A0E17] hover:bg-[#4A0E17]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FDF8F0] border-b border-[#4A0E17]/15 px-5 py-5 animate-fade-in-scale">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3 px-2 text-base font-medium text-[#2C1E1A] hover:text-[#4A0E17] border-b border-[#4A0E17]/8 last:border-b-0"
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
            className="mt-4 w-full py-3 px-5 text-sm font-semibold text-[#F3E5AB] bg-[#4A0E17] hover:bg-[#380910] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer"
          >
            Book Your Date
          </button>
        </div>
      )}
    </header>
  );
};
