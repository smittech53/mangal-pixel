import React from 'react';
import {
  Palette,
  Lock,
  MapPin,
  Shirt,
  ClipboardCheck,
  BookHeart,
} from 'lucide-react';
import { FEATURES_LIST } from '../data/weddingData';
import { LotusPixelDivider } from './BrandMotifs';

const ICON_MAP = {
  palette: Palette,
  lock: Lock,
  map: MapPin,
  shirt: Shirt,
  check: ClipboardCheck,
  book: BookHeart,
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-18 sm:py-24 bg-[#F6EDE0]/65 border-t border-[#4A0E17]/10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-xs font-medium tracking-[0.14em] text-[#8A6914] mb-3">
            Crafted For Indian Celebrations
          </p>
          <h2
            className="font-serif text-3xl sm:text-[44px] font-semibold leading-[1.1] text-[#2C1E1A]"
            style={{ textWrap: 'balance' }}
          >
            Every Ritual, Route, and Guest Detail — Handled With Taste.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#62504A] leading-relaxed">
            Built around how Indian families actually celebrate: multi-venue schedules, elder-friendly
            readability, selective event lists, and effortless WhatsApp sharing.
          </p>
          <LotusPixelDivider className="mt-6" />
        </div>

        {/* 6 Bespoke Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES_LIST.map((feature) => {
            const IconComponent = ICON_MAP[feature.icon];
            return (
              <article
                key={feature.id}
                className="group rounded-2xl bg-[#FDF8F0] border border-[#4A0E17]/12 hover:border-[#D4AF37]/70 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(74,14,23,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#4A0E17] text-[#F3E5AB] flex items-center justify-center border border-[#D4AF37]/30 group-hover:bg-[#380910] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-lg font-semibold text-[#B58E24] tabular-nums">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#2C1E1A] mb-2.5 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-[1.68] text-[#62504A]">{feature.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#4A0E17]/10">
                  <p className="text-xs font-medium text-[#8A6914]">{feature.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
