import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS, FAQ_ITEMS } from '../data/weddingData';
import { LotusPixelDivider } from './BrandMotifs';

interface ProcessAndFaqSectionProps {
  onStartProject: () => void;
}

export const ProcessAndFaqSection: React.FC<ProcessAndFaqSectionProps> = ({ onStartProject }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* 3-Step Process Section */}
      <section id="process" className="py-18 sm:py-24 bg-[#FDF8F0] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8A6914] mb-3">
              How It Works
            </p>
            <h2
              className="font-serif text-3xl sm:text-[44px] font-semibold leading-[1.1] text-[#2C1E1A]"
              style={{ textWrap: 'balance' }}
            >
              From Brief to Live Wedding Link in Three Calm Steps.
            </h2>
            <LotusPixelDivider className="mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl bg-white border border-[#4A0E17]/12 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#4A0E17]/10">
                    <span className="font-serif text-4xl font-semibold text-[#D4AF37] leading-none tabular-nums">
                      {step.number}
                    </span>
                    <span className="text-xs font-medium text-[#8A6914]">{step.duration}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#2C1E1A] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#62504A]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold text-[#F3E5AB] bg-[#4A0E17] hover:bg-[#380910] border border-[#D4AF37]/35 transition-colors cursor-pointer whitespace-nowrap"
            >
              Start Your 10-Minute Brief
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section
        id="faq"
        className="py-18 sm:py-24 bg-[#F6EDE0]/65 border-t border-[#4A0E17]/10 scroll-mt-16"
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8A6914] mb-3">
              Common Questions
            </p>
            <h2
              className="font-serif text-3xl sm:text-[42px] font-semibold leading-[1.12] text-[#2C1E1A]"
              style={{ textWrap: 'balance' }}
            >
              Everything Couples &amp; Families Ask Before Booking.
            </h2>
            <LotusPixelDivider className="mt-6" />
          </div>

          <div className="rounded-2xl bg-[#FDF8F0] border border-[#4A0E17]/12 divide-y divide-[#4A0E17]/10 overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#4A0E17]/[0.025] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                  >
                    <span className="font-serif text-xl sm:text-[22px] font-semibold text-[#2C1E1A] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8A6914] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm sm:text-[15px] leading-[1.7] text-[#62504A] animate-fade-in-scale">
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
