import React from 'react';
import { ArrowRight, Play, Globe, MailOpen } from 'lucide-react';
import {
  ArtImage,
  LotusPixelLogo,
  RoyalArchCrest,
  RoyalCornerOrnament,
} from './BrandMotifs';
import { GENERATED_IMAGES, ShowcaseCategory } from '../data/weddingData';

interface HeroSectionProps {
  onExploreGallery: (category: ShowcaseCategory) => void;
}

const FLOATING_PETALS = [
  { left: '9%', delay: '0s', duration: '9s', color: '#E09128', size: 'w-2 h-2.5' },
  { left: '24%', delay: '2.2s', duration: '11s', color: '#F3D98B', size: 'w-1.5 h-2' },
  { left: '46%', delay: '1.1s', duration: '10s', color: '#D4AF37', size: 'w-2 h-2' },
  { left: '72%', delay: '3.4s', duration: '9.5s', color: '#E09128', size: 'w-2 h-2.5' },
  { left: '88%', delay: '0.8s', duration: '11.5s', color: '#F3D98B', size: 'w-1.5 h-2' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreGallery }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#22060B] text-[#FAF5EC] pt-8 pb-16 sm:pt-12 sm:pb-22 lg:pt-14 lg:pb-26 border-b-2 border-[#D4AF37]/35"
    >
      {/* Full-Bleed Grand Royal Indian Wedding Celebration Backdrop */}
      <div className="absolute inset-0">
        <ArtImage
          src={GENERATED_IMAGES.celebrationHero}
          alt="Grand royal Indian wedding celebration courtyard with marigolds, glowing diyas, and mandap"
          className="w-full h-full object-cover object-center scale-[1.02]"
          fallbackTitle="Mangal Pixel Celebration"
        />
        {/* Layered warm crimson-velvet scrim for luminous gold readability while preserving the celebration glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#22060B]/84 via-[#2A070F]/72 to-[#1C0408]/95" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(224,145,40,0.16) 0%, rgba(34,6,11,0.55) 75%)',
          }}
        />
      </div>

      {/* Subtle Floating Marigold & Gold Shimmer Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_PETALS.map((petal, idx) => (
          <span
            key={idx}
            className={`absolute top-6 rounded-full animate-petal-drift opacity-0 ${petal.size}`}
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              backgroundColor: petal.color,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8">
        {/* Grand Centered Royal Wedding Invitation Card Frame */}
        <div className="relative rounded-[2rem] bg-[#22060B]/74 backdrop-blur-md border border-[#D4AF37]/50 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 shadow-[0_32px_90px_rgba(10,1,3,0.65)] text-center">
          {/* Inner Delicate Gold Double Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[1.5rem] border border-[#D4AF37]/25"
          />
          <RoyalCornerOrnament position="tl" />
          <RoyalCornerOrnament position="tr" />
          <RoyalCornerOrnament position="bl" />
          <RoyalCornerOrnament position="br" />

          {/* Ceremonial Arch Crown & Auspicious Blessing */}
          <div className="relative flex flex-col items-center">
            <RoyalArchCrest className="w-40 sm:w-52 h-8 mb-2" color="#E6C155" />

            <div className="flex items-center gap-2.5 mb-4">
              <LotusPixelLogo className="w-6 h-6" accentColor="#D4AF37" strokeColor="#FAF0D1" />
              <span className="text-xs sm:text-[13px] font-medium tracking-[0.22em] text-[#F3D98B]">
                ॥ शुभ विवाह डिजिटल आमंत्रण ॥
              </span>
            </div>

            <h1
              className="font-serif text-[2.45rem] sm:text-[3.6rem] lg:text-[4.45rem] font-semibold leading-[1.05] tracking-[-0.01em] text-gold-foil max-w-4xl"
              style={{ textWrap: 'balance' }}
            >
              Royal Digital Invitations Made for Indian Celebrations.
            </h1>

            <p className="mt-5 text-sm sm:text-[17px] leading-[1.75] text-[#FAF5EC]/88 max-w-2xl">
              Step into the warmth of marigolds, royal arches, and timeless family hospitality. We
              craft custom <span className="text-[#F3D98B] font-medium">Wedding Websites</span>,{' '}
              <span className="text-[#F3D98B] font-medium">Celebration Video Invites</span>, and{' '}
              <span className="text-[#F3D98B] font-medium">Designer E-Kankotri</span> — starting
              from ₹1,500.
            </p>

            {/* Ceremonial Centered CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onExploreGallery('websites')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-semibold text-[#22060B] bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#E6B83C] hover:brightness-105 shadow-[0_10px_32px_rgba(212,175,55,0.35)] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0D1]"
              >
                Step Inside the Gallery
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#packages"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold text-[#FAF0D1] border border-[#D4AF37]/55 hover:border-[#F3D98B] hover:bg-[#D4AF37]/12 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                View Packages · From ₹1,500
              </a>
            </div>
          </div>

          {/* 3 Scalloped Mughal-Arch Celebration Medallions inside the Hero */}
          <div className="relative mt-11 sm:mt-13 pt-9 border-t border-[#D4AF37]/22">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#F3D98B]/85 uppercase mb-6">
              Tap Any Creation to Experience It Live
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {/* Arch 1: Wedding Website */}
              <button
                type="button"
                onClick={() => onExploreGallery('websites')}
                className="group relative rounded-t-[110px] rounded-b-2xl p-1.5 bg-gradient-to-b from-[#D4AF37]/65 via-[#D4AF37]/25 to-[#D4AF37]/45 transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B]"
              >
                <div className="relative h-56 sm:h-64 rounded-t-[104px] rounded-b-xl overflow-hidden bg-[#160307]">
                  <ArtImage
                    src={GENERATED_IMAGES.udaipurPalace}
                    alt="Royal Udaipur Wedding Website preview"
                    className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-500"
                    fallbackTitle="Wedding Website"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E050A]/92 via-[#1E050A]/25 to-transparent" />
                  <div className="absolute bottom-4 inset-x-3">
                    <span className="inline-flex items-center justify-center gap-1 text-[10px] tracking-[0.16em] text-[#F3D98B] uppercase font-semibold">
                      <Globe className="w-3 h-3" />
                      Interactive Link
                    </span>
                    <p className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF5EC] leading-tight mt-0.5">
                      Wedding Websites
                    </p>
                  </div>
                </div>
              </button>

              {/* Arch 2: Wedding Celebration Video */}
              <button
                type="button"
                onClick={() => onExploreGallery('videos')}
                className="group relative rounded-t-[110px] rounded-b-2xl p-1.5 bg-gradient-to-b from-[#F3D98B] via-[#D4AF37]/50 to-[#D4AF37]/65 shadow-[0_14px_38px_rgba(212,175,55,0.22)] transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B]"
              >
                <div className="relative h-56 sm:h-64 rounded-t-[104px] rounded-b-xl overflow-hidden bg-[#160307]">
                  <ArtImage
                    src={GENERATED_IMAGES.weddingVideoCouple}
                    alt="Cinematic 9:16 Indian Wedding Video Invite preview"
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                    fallbackTitle="Celebration Videos"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E050A]/92 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center pb-6">
                    <span className="w-11 h-11 rounded-full bg-[#D4AF37]/95 text-[#22060B] flex items-center justify-center shadow-[0_0_24px_rgba(212,175,55,0.6)] group-hover:scale-105 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-4 inset-x-3">
                    <span className="inline-flex items-center justify-center gap-1 text-[10px] tracking-[0.16em] text-[#F3D98B] uppercase font-semibold">
                      9:16 Motion Reels
                    </span>
                    <p className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF5EC] leading-tight mt-0.5">
                      Invitation Videos
                    </p>
                  </div>
                </div>
              </button>

              {/* Arch 3: Royal E-Kankotri & E-Cards */}
              <button
                type="button"
                onClick={() => onExploreGallery('ecards')}
                className="group relative rounded-t-[110px] rounded-b-2xl p-1.5 bg-gradient-to-b from-[#D4AF37]/65 via-[#D4AF37]/25 to-[#D4AF37]/45 transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B]"
              >
                <div className="relative h-56 sm:h-64 rounded-t-[104px] rounded-b-xl overflow-hidden bg-[#160307]">
                  <ArtImage
                    src={GENERATED_IMAGES.royalKankotri}
                    alt="Royal Gold Foil E-Kankotri Card preview"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fallbackTitle="E-Kankotri"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E050A]/92 via-[#1E050A]/25 to-transparent" />
                  <div className="absolute bottom-4 inset-x-3">
                    <span className="inline-flex items-center justify-center gap-1 text-[10px] tracking-[0.16em] text-[#F3D98B] uppercase font-semibold">
                      <MailOpen className="w-3 h-3" />
                      Heirloom Cards
                    </span>
                    <p className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF5EC] leading-tight mt-0.5">
                      E-Cards &amp; Kankotri
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
