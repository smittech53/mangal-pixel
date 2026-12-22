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
  strokeColor = '#4A0E17',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle pixel constellation above lotus crown */}
    <rect x="16.5" y="3" width="3" height="3" fill={accentColor} />
    <rect x="11.5" y="5.5" width="2.2" height="2.2" fill={accentColor} opacity="0.7" />
    <rect x="22.3" y="5.5" width="2.2" height="2.2" fill={accentColor} opacity="0.7" />
    {/* Central geometric lotus petal */}
    <path
      d="M18 9C14.8 13.5 14 19 18 25.5C22 19 21.2 13.5 18 9Z"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Left & right inner petals */}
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
    {/* Outer cradling petals */}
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
    {/* Pixelated base anchor */}
    <rect x="13" y="29.5" width="2.2" height="2.2" fill={accentColor} opacity="0.75" />
    <rect x="16.9" y="29.5" width="2.2" height="2.2" fill={strokeColor} />
    <rect x="20.8" y="29.5" width="2.2" height="2.2" fill={accentColor} opacity="0.75" />
  </svg>
);

interface DividerProps {
  dark?: boolean;
  className?: string;
}

export const LotusPixelDivider: React.FC<DividerProps> = ({ dark = false, className = '' }) => {
  const lineClass = dark ? 'bg-[#D4AF37]/25' : 'bg-[#4A0E17]/15';
  const diamondFill = dark ? '#D4AF37' : '#B58E24';
  const stroke = dark ? '#F3E5AB' : '#4A0E17';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className={`h-px flex-1 max-w-[140px] ${lineClass}`} />
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 inline-block" style={{ backgroundColor: diamondFill, opacity: 0.55 }} />
        <svg viewBox="0 0 28 18" className="w-7 h-4" fill="none">
          <path
            d="M14 2C11.8 5.2 11.4 9.5 14 14C16.6 9.5 16.2 5.2 14 2Z"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d="M14 14C9.5 12.2 6.8 9 7.6 5.2C10.5 6.4 12.6 9.1 14 14Z"
            stroke={diamondFill}
            strokeWidth="1.1"
          />
          <path
            d="M14 14C18.5 12.2 21.2 9 20.4 5.2C17.5 6.4 15.4 9.1 14 14Z"
            stroke={diamondFill}
            strokeWidth="1.1"
          />
          <rect x="12.75" y="15.2" width="2.5" height="2.5" fill={diamondFill} />
        </svg>
        <span className="w-1.5 h-1.5 inline-block" style={{ backgroundColor: diamondFill, opacity: 0.55 }} />
      </div>
      <div className={`h-px flex-1 max-w-[140px] ${lineClass}`} />
    </div>
  );
};

interface ArtImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Resilient image component enforcing no-referrer policy and an editorial fallback surface.
 */
export const ArtImage: React.FC<ArtImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#4A0E17] via-[#340A10] to-[#24060B] flex flex-col items-center justify-center p-4 text-center">
        <LotusPixelLogo className="w-8 h-8 mb-2" accentColor="#D4AF37" strokeColor="#F3E5AB" />
        {fallbackTitle && (
          <span className="font-serif text-sm tracking-wide text-[#F3E5AB]">{fallbackTitle}</span>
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
