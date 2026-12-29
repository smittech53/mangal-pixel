import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_OFFERINGS, ShowcaseCategory } from '../data/weddingData';
import {
  ArtImage,
  LotusPixelDivider,
  RoyalArchCrest,
  RoyalCornerOrnament,
} from './BrandMotifs';

interface OfferingsSectionProps {
  onSelectOffering: (category: ShowcaseCategory) => void;
}

export const OfferingsSection: React.FC<OfferingsSectionProps> = ({ onSelectOffering }) => {
  return (
    <section
      id="creations"
      className="py-20 sm:py-26 bg-silk-paper border-b border-[#D4AF37]/30 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Ceremonial Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <div className="flex justify-center mb-2">
            <RoyalArchCrest className="w-36 h-7" color="#B58E24" />
          </div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6914] uppercase mb-2.5">
            Crafted For Your Shubh Vivah
          </p>
          <h2
            className="font-serif text-3xl sm:text-[48px] font-semibold leading-[1.06] text-[#4A0E17]"
            style={{ textWrap: 'balance' }}
          >
            Celebrate Every Ritual With Royal Digital Artistry.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#664C44] leading-relaxed">
            Every creation is designed with the grace of an Indian wedding card — warm, joyful,
            and made to delight grandparents and friends alike.
          </p>
          <LotusPixelDivider className="mt-6" />
        </div>

        {/* 3 Royal Mughal-Arch Embossed Stationery Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {CORE_OFFERINGS.map((item) => (
            <article
              key={item.id}
              className="group relative rounded-t-[140px] rounded-b-[1.75rem] bg-[#FFFDF9] border border-[#D4AF37]/55 p-3.5 shadow-[0_18px_46px_rgba(74,14,23,0.08)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:border-[#D4AF37] hover:shadow-[0_26px_58px_rgba(74,14,23,0.14)]"
            >
              <RoyalCornerOrnament position="bl" color="#C9A24B" />
              <RoyalCornerOrnament position="br" color="#C9A24B" />

              <div>
                {/* Scalloped Arch Portrait Image */}
                <div className="relative h-68 w-full rounded-t-[126px] rounded-b-xl overflow-hidden bg-[#22060B] border border-[#D4AF37]/35">
                  <ArtImage
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.imagePosition} group-hover:scale-105 transition-transform duration-500`}
                    fallbackTitle={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22060B]/85 via-[#22060B]/20 to-transparent" />
                  <div className="absolute bottom-4 inset-x-5 flex items-end justify-between">
                    <span className="font-serif text-3xl font-semibold text-[#F3D98B] leading-none tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#FAF0D1]">
                      {item.startingPrice}
                    </span>
                  </div>
                </div>

                {/* Editorial Stationery Copy */}
                <div className="px-4 pt-6 pb-4 text-center">
                  <p className="text-xs font-medium tracking-[0.06em] text-[#8A6914] mb-1.5">
                    {item.tagline}
                  </p>
                  <h3 className="font-serif text-[28px] font-semibold text-[#4A0E17] leading-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#664C44]">{item.description}</p>
                </div>
              </div>

              <div className="px-4 pb-5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectOffering(item.id)}
                  className="w-full py-3 px-5 rounded-full text-xs font-semibold tracking-[0.08em] text-[#FAF0D1] bg-[#4A0E17] hover:bg-[#350910] border border-[#D4AF37]/45 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {item.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
