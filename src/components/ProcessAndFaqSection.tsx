import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS, FAQ_ITEMS } from '../data/weddingData';
import {
  LotusPixelDivider,
  RoyalArchCrest,
  RoyalCornerOrnament,
} from './BrandMotifs';

interface ProcessAndFaqSectionProps {
  onStartProject: () => void;
}

export const ProcessAndFaqSection: React.FC<ProcessAndFaqSectionProps> = ({ onStartProject }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* 3-Step Ceremonial Journey */}
      <section id="process" className="py-20 sm:py-26 bg-silk-paper scroll-mt-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <div className="flex justify-center mb-2">
              <RoyalArchCrest className="w-36 h-7" color="#B58E24" />
            </div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6914] uppercase mb-2.5">
              Your Celebration Journey
            </p>
            <h2
              className="font-serif text-3xl sm:text-[46px] font-semibold leading-[1.08] text-[#4A0E17]"
              style={{ textWrap: 'balance' }}
            >
              From First Blessing to Grand Share in Three Simple Steps.
            </h2>
            <LotusPixelDivider className="mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-3xl bg-[#FFFDF9] border border-[#D4AF37]/45 p-7 sm:p-8 text-center shadow-[0_12px_34px_rgba(74,14,23,0.06)] flex flex-col justify-between"
              >
                <RoyalCornerOrnament position="tl" color="#C9A24B" />
                <RoyalCornerOrnament position="tr" color="#C9A24B" />

                <div>
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#4A0E17] border-2 border-[#D4AF37]/70 flex items-center justify-center shadow-sm">
                    <span className="font-serif text-2xl font-semibold text-[#F3D98B] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <p className="text-xs font-semibold tracking-wider text-[#8A6914] uppercase mb-2">
                    {step.duration}
                  </p>
                  <h3 className="font-serif text-[26px] font-semibold text-[#4A0E17] leading-snug mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#664C44]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-semibold text-[#FAF0D1] bg-[#4A0E17] hover:bg-[#350910] border border-[#D4AF37]/50 shadow-[0_10px_28px_rgba(74,14,23,0.18)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Begin Your Invitation Brief
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </section>

      {/* Warm Family FAQ Scroll */}
      <section
        id="faq"
        className="py-18 sm:py-24 bg-[#F3E6CE]/70 border-t border-[#D4AF37]/30 scroll-mt-16"
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6914] uppercase mb-2.5">
              Good To Know
            </p>
            <h2
              className="font-serif text-3xl sm:text-[42px] font-semibold leading-[1.1] text-[#4A0E17]"
              style={{ textWrap: 'balance' }}
            >
              Questions Families Ask Before Booking.
            </h2>
            <LotusPixelDivider className="mt-6" />
          </div>

          <div className="relative rounded-3xl bg-[#FFFDF9] border border-[#D4AF37]/45 divide-y divide-[#D4AF37]/25 overflow-hidden shadow-[0_14px_38px_rgba(74,14,23,0.06)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FBF5E9] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                  >
                    <span className="font-serif text-xl sm:text-[23px] font-semibold text-[#4A0E17] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B58E24] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 text-sm sm:text-[15px] leading-[1.72] text-[#664C44] animate-fade-in-scale">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
