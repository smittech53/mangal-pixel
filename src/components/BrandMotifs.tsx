import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  accentColor?: string;
  strokeColor?: string;
}

/**
 * Minimalist geometric lotus with subtle pixel accents — represents "Mangal" + "Pixel".
 */
export const LotusPixelLogo: React.FC<LogoProps> = ({
  className = 'w-7 h-7',
  accentColor = '#D4AF37',
  strokeColor = '#FAF0D1',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="16.5" y="3" width="3" height="3" fill={accentColor} />
    <rect x="11.5" y="5.5" width="2.2" height="2.2" fill={accentColor} opacity="0.75" />
    <rect x="22.3" y="5.5" width="2.2" height="2.2" fill={accentColor} opacity="0.75" />
    <path
      d="M18 9C14.8 13.5 14 19 18 25.5C22 19 21.2 13.5 18 9Z"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M18 25.5C12.2 22.8 9.2 18 10.5 12.2C14.2 13.8 16.5 17.5 18 25.5Z"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M18 25.5C23.8 22.8 26.8 18 25.5 12.2C21.8 13.8 19.5 17.5 18 25.5Z"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M18 26.5C11 26.5 6.5 23.5 5 18.2C8.8 18.2 12.5 20.5 18 26.5Z"
      stroke={accentColor}
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <path
      d="M18 26.5C25 26.5 29.5 23.5 31 18.2C27.2 18.2 23.5 20.5 18 26.5Z"
      stroke={accentColor}
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <rect x="13" y="29.5" width="2.2" height="2.2" fill={accentColor} opacity="0.75" />
    <rect x="16.9" y="29.5" width="2.2" height="2.2" fill={strokeColor} />
    <rect x="20.8" y="29.5" width="2.2" height="2.2" fill={accentColor} opacity="0.75" />
  </svg>
);

interface DividerProps {
  dark?: boolean;
  className?: string;
}

/**
 * Ceremonial Toran-inspired lotus filigree divider used between invitation chapters.
 */
export const LotusPixelDivider: React.FC<DividerProps> = ({ dark = false, className = '' }) => {
  const lineColor = dark ? 'rgba(212,175,55,0.4)' : 'rgba(138,105,20,0.35)';
  const gold = dark ? '#F3D98B' : '#B58E24';
  const accent = dark ? '#D4AF37' : '#5B0E1A';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[130px]" style={{ background: `linear-gradient(to right, transparent, ${lineColor})` }} />
      <svg viewBox="0 0 110 26" className="w-24 h-6 shrink-0" fill="none">
        {/* Scalloped decorative arch flourish */}
        <path
          d="M4 13 C18 13 24 5 36 13 C44 18 50 5 55 3 C60 5 66 18 74 13 C86 5 92 13 106 13"
          stroke={gold}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M55 6 C52 10.5 51.6 15.2 55 20.5 C58.4 15.2 58 10.5 55 6 Z"
          stroke={accent}
          strokeWidth="1.25"
          fill={dark ? 'rgba(212,175,55,0.22)' : 'rgba(212,175,55,0.18)'}
        />
        <rect x="53.6" y="22" width="2.8" height="2.8" fill={gold} />
        <circle cx="36" cy="13" r="1.8" fill={gold} />
        <circle cx="74" cy="13" r="1.8" fill={gold} />
      </svg>
      <div className="h-px flex-1 max-w-[130px]" style={{ background: `linear-gradient(to left, transparent, ${lineColor})` }} />
    </div>
  );
};

/**
 * Delicate gold Mughal/Rajasthani corner ornament for embossed wedding invitation frames.
 */
export const RoyalCornerOrnament: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}> = ({ position, color = '#D4AF37' }) => {
  const rotationMap = {
    tl: 'top-2.5 left-2.5 rotate-0',
    tr: 'top-2.5 right-2.5 rotate-90',
    br: 'bottom-2.5 right-2.5 rotate-180',
    bl: 'bottom-2.5 left-2.5 -rotate-90',
  };

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-7 h-7 sm:w-8 sm:h-8 opacity-75 ${rotationMap[position]}`}
    >
      <path d="M2 34 V8 C2 4.5 4.5 2 8 2 H34" stroke={color} strokeWidth="1.2" />
      <path d="M7 26 V10 C7 8.3 8.3 7 10 7 H26" stroke={color} strokeWidth="0.9" opacity="0.65" />
      <rect x="10.5" y="10.5" width="3" height="3" fill={color} />
    </svg>
  );
};

/**
 * Subtle decorative Mughal Jharokha Arch Crown for section headers & royal cards.
 */
export const RoyalArchCrest: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-44 h-8',
  color = '#D4AF37',
}) => (
  <svg viewBox="0 0 220 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 36 C36 36 52 24 72 24 C86 24 98 16 110 5 C122 16 134 24 148 24 C168 24 184 36 210 36"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M36 36 C56 33 70 28 84 28 C94 28 103 21 110 13 C117 21 126 28 136 28 C150 28 164 33 184 36"
      stroke={color}
      strokeWidth="0.9"
      opacity="0.55"
    />
    <circle cx="110" cy="4" r="2.2" fill={color} />
    <circle cx="72" cy="24" r="1.5" fill={color} opacity="0.8" />
    <circle cx="148" cy="24" r="1.5" fill={color} opacity="0.8" />
  </svg>
);

interface ArtImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ArtImage: React.FC<ArtImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#5B0E1A] via-[#340A10] to-[#22060B] flex flex-col items-center justify-center p-4 text-center">
        <LotusPixelLogo className="w-8 h-8 mb-2" accentColor="#D4AF37" strokeColor="#FAF0D1" />
        {fallbackTitle && (
          <span className="font-serif text-sm tracking-wide text-[#FAF0D1]">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
