import React from 'react';
import { Check, ArrowRight, Globe2 } from 'lucide-react';
import { PRICING_TIERS } from '../data/weddingData';
import { LotusPixelDivider } from './BrandMotifs';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPackage }) => {
  return (
    <section
      id="packages"
      className="relative py-20 sm:py-28 bg-[#24060B] text-[#FDF8F0] scroll-mt-16 overflow-hidden"
    >
      {/* Subtle warm top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[300px] opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(212,175,55,0.35) 0%, transparent 72%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF37] mb-3">
            Transparent Studio Packages
          </p>
          <h2
            className="font-serif text-3xl sm:text-[46px] font-semibold leading-[1.08] text-[#FDF8F0]"
            style={{ textWrap: 'balance' }}
          >
            Bespoke Craftsmanship, Clear Pricing.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#FDF8F0]/80 leading-relaxed tracking-[0.01em]">
            Affordable wedding website invitations, digital wedding cards, and E-Kankotri designed
            for every Indian family — starting from ₹2,000 and customized as per your needs.
          </p>

          <div className="mt-4 inline-flex items-center justify-center gap-2 text-xs text-[#F3E5AB]/85">
            <Globe2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Starting from ₹2,000 · Final quote varies simply by customization</span>
          </div>

          <LotusPixelDivider dark className="mt-7" />
        </div>

        {/* 3-Tier Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);
            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? 'bg-[#360A12] border-2 border-[#D4AF37] shadow-[0_24px_60px_rgba(0,0,0,0.4)]'
                    : 'bg-[#2D080E] border border-[#D4AF37]/25'
                }`}
              >
                <div>
                  {/* Most Popular Gold Badge on Tier 2 */}
                  {isPopular && (
                    <div className="inline-flex items-center mb-4 px-3 py-1 rounded-md bg-[#D4AF37] text-[#24060B] text-[11px] font-bold tracking-[0.08em] uppercase">
                      Most Popular
                    </div>
                  )}

                  <h3 className="font-serif text-[28px] font-semibold text-[#FDF8F0] leading-tight">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#FDF8F0]/75 tracking-[0.01em]">
                    {tier.subtitle}
                  </p>

                  {/* Price Block */}
                  <div className="mt-6 pb-6 border-b border-[#D4AF37]/20">
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#D4AF37] uppercase mb-1">
                      Starting from
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl sm:text-[44px] font-semibold text-[#F3E5AB] tabular-nums leading-none">
                        {tier.price}
                      </span>
                      <span className="text-xs text-[#FDF8F0]/65">based on customization</span>
                    </div>
                    <p className="mt-2 text-xs text-[#D4AF37]/90">{tier.turnaround}</p>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#FDF8F0]/90">
                        <span className="mt-0.5 w-4.5 h-4.5 rounded-full bg-[#D4AF37]/18 text-[#F3E5AB] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="leading-snug tracking-[0.01em]">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => onSelectPackage(tier.name)}
                  className={`mt-8 w-full py-3.5 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB] ${
                    isPopular
                      ? 'bg-[#D4AF37] hover:bg-[#C39E2C] text-[#24060B] shadow-[0_8px_24px_rgba(212,175,55,0.28)]'
                      : 'bg-transparent hover:bg-[#D4AF37]/12 text-[#F3E5AB] border border-[#D4AF37]/45'
                  }`}
                >
                  Select Package
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Subtle reassurance line */}
        <p className="mt-10 text-center text-xs text-[#FDF8F0]/65">
          All packages focus strictly on wedding cards, digital E-Kankotri, and custom wedding
          invitation websites — priced transparently according to your customization needs.
        </p>
      </div>
    </section>
  );
};
