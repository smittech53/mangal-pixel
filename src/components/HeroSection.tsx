import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, CalendarCheck, Sparkles, Shirt } from 'lucide-react';
import { ArtImage, LotusPixelLogo } from './BrandMotifs';
import { GENERATED_IMAGES } from '../data/weddingData';

interface HeroSectionProps {
  onExploreDemo: (focusTab?: 'events' | 'rsvp' | 'guide') => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Target sample wedding date ~54 days from Dec 19, 2026 -> Feb 12, 2027 16:30 IST
const TARGET_WEDDING_DATE = new Date('2027-02-12T11:00:00Z').getTime();

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = Math.max(0, TARGET_WEDDING_DATE - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreDemo }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (val: number) => String(val).padStart(2, '0');

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FDF8F0] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle warm radial glow behind phone frame — restrained luxury depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[620px] h-[620px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(74,14,23,0.06) 52%, transparent 75%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Quiet unboxed studio kicker */}
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] text-[#8A6914] mb-5">
              Bespoke Digital Wedding Studio · Pan-India &amp; Global NRI
            </p>

            <h1
              className="font-serif text-[2.45rem] sm:text-[3.35rem] lg:text-[4rem] font-semibold leading-[1.06] tracking-[-0.015em] text-[#2C1E1A] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Your Wedding Deserves More Than a{' '}
              <span className="italic text-[#4A0E17]">5-Page PDF.</span>
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.68] text-[#62504A] max-w-xl mb-8">
              Interactive wedding websites, bespoke event artwork, one-tap Google Maps, smart RSVP
              tracking, and live guest guides — all in one sleek link crafted for WhatsApp and
              modern mobile viewing.
            </p>

            {/* Dual CTAs: Primary Gold + Secondary Outline */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <button
                type="button"
                onClick={() => onExploreDemo('events')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg text-sm font-semibold text-[#24060B] bg-[#D4AF37] hover:bg-[#C39E2C] shadow-[0_6px_20px_rgba(212,175,55,0.28)] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF8F0]"
              >
                Explore Live Demo
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#packages"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-sm font-semibold text-[#4A0E17] border border-[#4A0E17]/30 hover:border-[#4A0E17] hover:bg-[#4A0E17]/[0.04] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                View Packages
              </a>
            </div>

            {/* Quiet Proof Metrics Row */}
            <div className="pt-6 border-t border-[#4A0E17]/12 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
              <div>
                <p className="font-serif text-2xl sm:text-[28px] font-semibold text-[#4A0E17] leading-none tabular-nums">
                  3–5 Days
                </p>
                <p className="mt-1.5 text-xs text-[#62504A]">First live draft on phone</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-[28px] font-semibold text-[#4A0E17] leading-none tabular-nums">
                  Zero Apps
                </p>
                <p className="mt-1.5 text-xs text-[#62504A]">Opens instantly via WhatsApp</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-[28px] font-semibold text-[#4A0E17] leading-none tabular-nums">
                  PIN Ready
                </p>
                <p className="mt-1.5 text-xs text-[#62504A]">Private event guest passes</p>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Smartphone Live Invite Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[335px] sm:max-w-[355px] animate-gentle-float">
              {/* Decorative antique gold hairline offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-[2.6rem] border border-[#D4AF37]/30 pointer-events-none"
              />

              {/* Sleek Smartphone Bezel */}
              <div className="relative rounded-[2.35rem] bg-[#1C0B0E] p-2.5 shadow-[0_28px_70px_rgba(36,6,11,0.28)] border border-[#D4AF37]/35">
                {/* Speaker Notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-24 h-5 bg-[#1C0B0E] rounded-full flex items-center justify-center">
                  <span className="w-10 h-1 rounded-full bg-white/15" />
                </div>

                {/* Inner Live Screen */}
                <div className="relative rounded-[1.85rem] overflow-hidden bg-[#FDF8F0] text-[#2C1E1A]">
                  {/* Heritage Hero Media inside Phone */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <ArtImage
                      src={GENERATED_IMAGES.udaipurPalace}
                      alt="Aarav and Ananya royal Udaipur wedding palace courtyard preview"
                      className="w-full h-full object-cover object-[center_18%]"
                      fallbackTitle="Aarav & Ananya"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24060B] via-[#24060B]/45 to-black/25" />

                    {/* Top URL bar hint */}
                    <div className="absolute top-8 inset-x-0 flex justify-center">
                      <span className="text-[10px] tracking-[0.12em] text-[#F3E5AB]/90 font-medium">
                        aaravwedsananya.com
                      </span>
                    </div>

                    {/* Couple Overlay Typography */}
                    <div className="absolute bottom-4 inset-x-4 text-center">
                      <div className="flex justify-center mb-1.5">
                        <LotusPixelLogo
                          className="w-5 h-5"
                          accentColor="#D4AF37"
                          strokeColor="#F3E5AB"
                        />
                      </div>
                      <p className="text-[10px] tracking-[0.2em] text-[#F3E5AB]/90 font-medium">
                        SHUBH VIVAH · UDAIPUR
                      </p>
                      <h2 className="font-serif text-[30px] leading-tight font-semibold text-[#FDF8F0] mt-0.5">
                        Aarav &amp; Ananya
                      </h2>
                      <p className="text-[11px] text-[#F3E5AB]/85 mt-0.5">
                        12 – 14 February 2027
                      </p>
                    </div>
                  </div>

                  {/* Live Countdown Band */}
                  <div className="bg-[#24060B] px-4 py-3.5 border-y border-[#D4AF37]/25">
                    <p className="text-[10px] text-center tracking-[0.16em] text-[#F3E5AB]/75 mb-2">
                      COUNTING DOWN TO MANDAP MUHURAT
                    </p>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      {[
                        { label: 'Days', value: String(timeLeft.days) },
                        { label: 'Hrs', value: pad(timeLeft.hours) },
                        { label: 'Min', value: pad(timeLeft.minutes) },
                        { label: 'Sec', value: pad(timeLeft.seconds) },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="rounded-lg bg-[#380A12] border border-[#D4AF37]/20 py-1.5"
                        >
                          <div className="font-serif text-lg font-semibold text-[#F3E5AB] leading-none tabular-nums">
                            {unit.value}
                          </div>
                          <div className="text-[9px] text-[#FDF8F0]/65 mt-1 tracking-wider">
                            {unit.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Interactive Actions Inside Phone Preview */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs border-b border-[#4A0E17]/10 pb-2.5">
                      <div>
                        <p className="font-serif text-base font-semibold text-[#4A0E17] leading-tight">
                          Mandap Muhurat
                        </p>
                        <p className="text-[11px] text-[#62504A]">
                          Sat, 13 Feb · 4:30 PM · City Palace
                        </p>
                      </div>
                      <span className="text-[11px] font-medium text-[#8A6914]">4 Events</span>
                    </div>

                    {/* Interactive quick action buttons linking straight to live demo */}
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => onExploreDemo('guide')}
                        className="flex flex-col items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl bg-white border border-[#4A0E17]/12 hover:border-[#D4AF37] text-[#4A0E17] transition-colors cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#B58E24]" />
                        <span className="text-[10px] font-semibold whitespace-nowrap">
                          Venue Pin
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onExploreDemo('events')}
                        className="flex flex-col items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl bg-white border border-[#4A0E17]/12 hover:border-[#D4AF37] text-[#4A0E17] transition-colors cursor-pointer"
                      >
                        <Shirt className="w-3.5 h-3.5 text-[#B58E24]" />
                        <span className="text-[10px] font-semibold whitespace-nowrap">
                          Dress Code
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onExploreDemo('rsvp')}
                        className="flex flex-col items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl bg-[#4A0E17] hover:bg-[#380910] text-[#F3E5AB] transition-colors cursor-pointer"
                      >
                        <CalendarCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span className="text-[10px] font-semibold whitespace-nowrap">
                          RSVP Now
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onExploreDemo('events')}
                      className="w-full py-2 px-3 rounded-lg bg-[#F6EDE0] hover:bg-[#EFE2CE] text-[11px] font-medium text-[#4A0E17] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-[#B58E24]" />
                      Tap to try full interactive preview below
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
