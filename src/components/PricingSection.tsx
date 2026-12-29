import React from 'react';
import { Check, ArrowRight, Globe2 } from 'lucide-react';
import { PRICING_TIERS } from '../data/weddingData';
import {
  LotusPixelDivider,
  RoyalArchCrest,
  RoyalCornerOrnament,
} from './BrandMotifs';

export const PricingSection: React.FC = () => {
  return (
    <section
      id="packages"
      className="relative py-20 sm:py-28 bg-royal-velvet text-[#FAF5EC] scroll-mt-16 overflow-hidden border-y-2 border-[#D4AF37]/30"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Ceremonial Pricing Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <div className="flex justify-center mb-2">
            <RoyalArchCrest className="w-40 h-7" color="#E6C155" />
          </div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#F3D98B] uppercase mb-2.5">
            Celebration Packages
          </p>
          <h2
            className="font-serif text-3xl sm:text-[48px] font-semibold leading-[1.06] text-gold-foil"
            style={{ textWrap: 'balance' }}
          >
            Bespoke Craftsmanship, Clear Pricing.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#FAF5EC]/82 leading-relaxed tracking-[0.01em]">
            Wedding invitation websites, celebration videos, and digital E-Kankotri designed for
            every Indian family — starting from ₹1,500 and customized as per your celebration.
          </p>

          <div className="mt-4 inline-flex items-center justify-center gap-2 text-xs text-[#F3D98B]/90">
            <Globe2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Starting from ₹1,500 · Final quote varies simply by customization</span>
          </div>

          <LotusPixelDivider dark className="mt-7" />
        </div>

        {/* 3 Royal Embossed Invitation-Style Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);
            return (
              <div
                key={tier.id}
                className={`relative rounded-[1.75rem] p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1.5 ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#3B0B15] via-[#2C070E] to-[#22050B] border-2 border-[#E6C155] shadow-[0_28px_70px_rgba(0,0,0,0.5)]'
                    : 'bg-[#29070E]/92 border border-[#D4AF37]/38 shadow-[0_18px_46px_rgba(0,0,0,0.35)]'
                }`}
              >
                <RoyalCornerOrnament position="tl" color={isPopular ? '#F3D98B' : '#D4AF37'} />
                <RoyalCornerOrnament position="tr" color={isPopular ? '#F3D98B' : '#D4AF37'} />
                <RoyalCornerOrnament position="bl" color={isPopular ? '#F3D98B' : '#D4AF37'} />
                <RoyalCornerOrnament position="br" color={isPopular ? '#F3D98B' : '#D4AF37'} />

                <div>
                  <div className="text-center pb-5 border-b border-[#D4AF37]/25">
                    {isPopular ? (
                      <p className="text-[11px] font-bold tracking-[0.2em] text-[#F3D98B] uppercase mb-2">
                        ★ Most Loved by Families
                      </p>
                    ) : (
                      <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AF37]/85 uppercase mb-2">
                        Shubh Vivah Collection
                      </p>
                    )}

                    <h3 className="font-serif text-[28px] sm:text-[30px] font-semibold text-[#FAF5EC] leading-tight">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#FAF5EC]/75">
                      {tier.subtitle}
                    </p>

                    <div className="mt-5">
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#D4AF37] uppercase mb-1">
                        Starting from
                      </p>
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="font-serif text-[44px] font-semibold text-gold-foil tabular-nums leading-none">
                          {tier.price}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#F3D98B]/85">{tier.turnaround}</p>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#FAF5EC]/90">
                        <span className="mt-0.5 w-4.5 h-4.5 rounded-full bg-[#D4AF37]/20 text-[#F3D98B] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="leading-snug tracking-[0.01em]">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Regal Rounded Pill Button linked to Razorpay Payment URL */}
                <a
                  href={tier.paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full py-3.5 px-5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0D1] ${
                    isPopular
                      ? 'bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#E6B83C] hover:brightness-105 text-[#22060B] shadow-[0_10px_28px_rgba(212,175,55,0.32)]'
                      : 'bg-transparent hover:bg-[#D4AF37]/15 text-[#FAF0D1] border border-[#D4AF37]/55'
                  }`}
                >
                  Select Package
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-[#FAF5EC]/70">
          Every wedding is unique — tell us your ceremonies and preferred language for a warm,
          custom quote tailored to your family.
        </p>
      </div>
    </section>
  );
};
