import React, { useState } from 'react';
import { X, Check, FileWarning, Sparkles } from 'lucide-react';
import { COMPARISON_ITEMS } from '../data/weddingData';
import { LotusPixelDivider } from './BrandMotifs';

export const ComparisonSection: React.FC = () => {
  const [mobileView, setMobileView] = useState<'mangal' | 'pdf'>('mangal');

  return (
    <section className="py-16 sm:py-24 bg-[#F6EDE0]/65 border-y border-[#4A0E17]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-medium tracking-[0.14em] text-[#8A6914] mb-3">
            Why Modern Couples Switch
          </p>
          <h2
            className="font-serif text-3xl sm:text-[42px] font-semibold leading-[1.12] text-[#2C1E1A]"
            style={{ textWrap: 'balance' }}
          >
            Leave Static Invites Behind. Welcome Guests With Effortless Grace.
          </h2>
          <LotusPixelDivider className="mt-6" />
        </div>

        {/* Mobile Quick Segmented Switcher */}
        <div className="flex md:hidden justify-center mb-6">
          <div className="inline-flex p-1 rounded-xl bg-[#FDF8F0] border border-[#4A0E17]/15">
            <button
              type="button"
              onClick={() => setMobileView('pdf')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                mobileView === 'pdf'
                  ? 'bg-[#2C1E1A]/10 text-[#2C1E1A]'
                  : 'text-[#62504A]'
              }`}
            >
              Traditional PDF
            </button>
            <button
              type="button"
              onClick={() => setMobileView('mangal')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                mobileView === 'mangal'
                  ? 'bg-[#4A0E17] text-[#F3E5AB]'
                  : 'text-[#62504A]'
              }`}
            >
              Mangal Pixel Experience
            </button>
          </div>
        </div>

        {/* Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Traditional PDF Invites */}
          <div
            className={`${
              mobileView === 'pdf' ? 'block' : 'hidden md:block'
            } rounded-2xl bg-[#FDF8F0] border border-[#2C1E1A]/12 p-6 sm:p-8 flex flex-col`}
          >
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#2C1E1A]/10">
              <div>
                <p className="text-xs font-medium text-[#62504A] mb-1">The Old Way</p>
                <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#2C1E1A]">
                  Traditional PDF Invites
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#2C1E1A]/6 flex items-center justify-center text-[#62504A] shrink-0">
                <FileWarning className="w-5 h-5" />
              </div>
            </div>

            <ul className="space-y-5 flex-1">
              {COMPARISON_ITEMS.map((item) => (
                <li
                  key={item.category}
                  className="flex items-start gap-3.5 pb-5 border-b border-[#2C1E1A]/8 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#2C1E1A]/8 text-[#62504A] flex items-center justify-center shrink-0">
                    <X className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#2C1E1A]/70 mb-0.5">
                      {item.category}
                    </p>
                    <p className="text-sm leading-relaxed text-[#62504A]">{item.pdf}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Mangal Pixel Experience */}
          <div
            className={`${
              mobileView === 'mangal' ? 'block' : 'hidden md:block'
            } rounded-2xl bg-[#24060B] text-[#FDF8F0] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-[0_20px_50px_rgba(36,6,11,0.16)] flex flex-col`}
          >
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#D4AF37]/20">
              <div>
                <p className="text-xs font-medium text-[#D4AF37] mb-1">The Bespoke Digital Way</p>
                <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FDF8F0]">
                  Mangal Pixel Experience
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#F3E5AB] shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            <ul className="space-y-5 flex-1">
              {COMPARISON_ITEMS.map((item) => (
                <li
                  key={item.category}
                  className="flex items-start gap-3.5 pb-5 border-b border-[#D4AF37]/15 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#F3E5AB] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#F3E5AB] mb-0.5 tracking-wide">
                      {item.category}
                    </p>
                    <p className="text-sm leading-relaxed text-[#FDF8F0]/88">{item.mangal}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
