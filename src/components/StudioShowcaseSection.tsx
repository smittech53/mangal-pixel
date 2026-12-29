import React, { useState, useEffect } from 'react';
import {
  Globe,
  Film,
  MailOpen,
  Play,
  Pause,
  RotateCcw,
  Music,
  Shirt,
  MapPin,
  Check,
  X,
  Eye,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  ShowcaseCategory,
  DemoThemeId,
  DEMO_THEMES,
  DEMO_EVENTS,
  VIDEO_SAMPLES,
  ECARD_SAMPLES,
  WeddingEvent,
  ECardSample,
} from '../data/weddingData';
import {
  ArtImage,
  LotusPixelDivider,
  LotusPixelLogo,
  RoyalArchCrest,
  RoyalCornerOrnament,
} from './BrandMotifs';

interface StudioShowcaseSectionProps {
  activeCategory: ShowcaseCategory;
  onCategoryChange: (cat: ShowcaseCategory) => void;
  onCustomizeRequest: (packageName: string, note?: string) => void;
}

const TARGET_DATE = new Date('2027-02-12T11:00:00Z').getTime();

function getCountdown() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const CONFETTI_PIECES = [
  { left: '16%', delay: '0ms', color: '#D4AF37' },
  { left: '32%', delay: '60ms', color: '#4A0E17' },
  { left: '50%', delay: '100ms', color: '#0F3D31' },
  { left: '68%', delay: '40ms', color: '#D4AF37' },
  { left: '84%', delay: '80ms', color: '#F3D98B' },
];

export const StudioShowcaseSection: React.FC<StudioShowcaseSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onCustomizeRequest,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<DemoThemeId>('royal-maroon');
  const [siteTab, setSiteTab] = useState<'events' | 'rsvp'>('events');
  const [dressCodeEvent, setDressCodeEvent] = useState<WeddingEvent | null>(null);
  const [countdown, setCountdown] = useState(getCountdown);

  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState('2');
  const [rsvpDone, setRsvpDone] = useState(false);
  const [rsvpError, setRsvpError] = useState('');
  const [mapNotice, setMapNotice] = useState<string | null>(null);

  const [playingVideoId, setPlayingVideoId] = useState<string | null>('royal-palace-reel');
  const [videoSceneIndex, setVideoSceneIndex] = useState<Record<string, number>>({
    'royal-palace-reel': 0,
    'marigold-haldi-reel': 0,
    'emerald-evening-reel': 0,
  });

  const [inspectedCard, setInspectedCard] = useState<ECardSample | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!playingVideoId || activeCategory !== 'videos') return;
    const interval = window.setInterval(() => {
      setVideoSceneIndex((prev) => {
        const current = prev[playingVideoId] ?? 0;
        return {
          ...prev,
          [playingVideoId]: (current + 1) % 3,
        };
      });
    }, 3200);
    return () => window.clearInterval(interval);
  }, [playingVideoId, activeCategory]);

  const theme = DEMO_THEMES[selectedTheme];
  const pad = (n: number) => String(n).padStart(2, '0');

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setRsvpError('Please enter your name to confirm.');
      return;
    }
    setRsvpError('');
    setRsvpDone(true);
  };

  const handleMapTap = (venue: string) => {
    setMapNotice(`Google Maps pin ready for ${venue}`);
    window.setTimeout(() => setMapNotice(null), 2800);
  };

  return (
    <section
      id="gallery"
      className="py-20 sm:py-26 bg-[#F3E6CE]/75 border-b border-[#D4AF37]/30 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Ceremonial Gallery Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <div className="flex justify-center mb-2">
            <RoyalArchCrest className="w-36 h-7" color="#B58E24" />
          </div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6914] uppercase mb-2.5">
            Live Celebration Gallery
          </p>
          <h2
            className="font-serif text-3xl sm:text-[48px] font-semibold leading-[1.06] text-[#4A0E17]"
            style={{ textWrap: 'balance' }}
          >
            Experience Our Websites, Videos &amp; E-Kankotri Live.
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#664C44] leading-relaxed">
            Browse interactive wedding invitations, watch 9:16 celebration videos, or inspect our
            gold-foil inspired digital wedding cards.
          </p>
          <LotusPixelDivider className="mt-6" />
        </div>

        {/* Regal Embossed 3-Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Creation categories"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-[#22060B] border border-[#D4AF37]/45 shadow-[0_14px_36px_rgba(34,6,11,0.2)]"
          >
            {[
              { id: 'websites' as const, label: 'Wedding Websites', icon: Globe },
              { id: 'videos' as const, label: 'Invitation Videos', icon: Film },
              { id: 'ecards' as const, label: 'E-Cards & E-Kankotri', icon: MailOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#E6B83C] text-[#22060B] shadow-sm'
                      : 'text-[#FAF0D1]/85 hover:text-[#F3D98B]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* TAB 1: WEDDING WEBSITES LIVE SAMPLE                          */}
        {/* ============================================================ */}
        {activeCategory === 'websites' && (
          <div className="max-w-5xl mx-auto animate-fade-in-scale">
            {/* Simple Style Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#5F4D47] mr-1">Choose Theme:</span>
                {(Object.keys(DEMO_THEMES) as DemoThemeId[]).map((id) => {
                  const active = selectedTheme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedTheme(id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#4A0E17] text-[#F7E8BA] border-[#4A0E17]'
                          : 'bg-white text-[#261714] border-[#4A0E17]/15 hover:border-[#D4AF37]'
                      }`}
                    >
                      {DEMO_THEMES[id].label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  onCustomizeRequest(
                    'Wedding Invitation Website',
                    `Interested in the ${theme.label} website style.`
                  )
                }
                className="text-xs font-semibold text-[#4A0E17] hover:text-[#8A6914] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Customize This Style on WhatsApp →
              </button>
            </div>

            {/* Clean Luxury Website Preview Window */}
            <div className="relative rounded-[1.75rem] overflow-hidden bg-white border-2 border-[#D4AF37]/55 shadow-[0_28px_72px_rgba(34,6,11,0.18)]">
              <RoyalCornerOrnament position="tl" color="#F3D98B" />
              <RoyalCornerOrnament position="tr" color="#F3D98B" />
              {/* Toast for Google Maps tap */}
              {mapNotice && (
                <div
                  role="status"
                  className="absolute top-4 left-1/2 -translate-x-1/2 z-30 px-4 py-2.5 rounded-xl bg-[#1E050A] text-[#F7E8BA] border border-[#D4AF37]/50 shadow-xl text-xs font-medium flex items-center gap-2 animate-fade-in-scale"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{mapNotice}</span>
                </div>
              )}

              {/* Website Hero Cover */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <ArtImage
                  src={theme.heroImage}
                  alt={`${theme.coupleNames} interactive wedding website`}
                  className={`w-full h-full object-cover ${theme.heroImagePosition} transition-all duration-500`}
                  fallbackTitle={theme.coupleNames}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/40 to-black/20" />

                <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-9 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif text-base font-semibold tracking-[0.2em] text-[#F7E8BA]">
                      {theme.monogram}
                    </span>
                    <span className="text-[11px] tracking-wider text-white/85">
                      {theme.cityTag}
                    </span>
                  </div>

                  <div className="text-center max-w-xl mx-auto">
                    <p className="text-[11px] tracking-[0.22em] text-[#F7E8BA] font-medium mb-1">
                      SHUBH VIVAH INVITATION
                    </p>
                    <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
                      {theme.coupleNames}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 mt-1.5">
                      {theme.dateHeadline} &nbsp;·&nbsp; {theme.locationHeadline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Countdown & Simple Tab Bar */}
              <div
                className={`${theme.subtleBandBg} border-b ${theme.borderColor} px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4`}
              >
                {/* Live Countdown */}
                <div className="flex items-center gap-4 text-center">
                  {[
                    { label: 'Days', value: String(countdown.days) },
                    { label: 'Hrs', value: pad(countdown.hours) },
                    { label: 'Min', value: pad(countdown.minutes) },
                    { label: 'Sec', value: pad(countdown.seconds) },
                  ].map((u) => (
                    <div key={u.label}>
                      <div
                        className={`font-serif text-xl sm:text-2xl font-semibold leading-none tabular-nums ${theme.accentText}`}
                      >
                        {u.value}
                      </div>
                      <div className={`text-[10px] mt-0.5 ${theme.mutedText}`}>{u.label}</div>
                    </div>
                  ))}
                </div>

                {/* Inner Tabs */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/5">
                  <button
                    type="button"
                    onClick={() => setSiteTab('events')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      siteTab === 'events'
                        ? `${theme.buttonBg} ${theme.buttonText}`
                        : `${theme.mutedText}`
                    }`}
                  >
                    Wedding Events
                  </button>
                  <button
                    type="button"
                    onClick={() => setSiteTab('rsvp')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      siteTab === 'rsvp'
                        ? `${theme.buttonBg} ${theme.buttonText}`
                        : `${theme.mutedText}`
                    }`}
                  >
                    Guest RSVP
                  </button>
                </div>
              </div>

              {/* Website Preview Body */}
              <div className={`p-5 sm:p-8 ${theme.pageBg} ${theme.primaryText}`}>
                {siteTab === 'events' ? (
                  <div className="space-y-6">
                    <p className={`text-sm text-center max-w-2xl mx-auto ${theme.mutedText}`}>
                      {theme.welcomeNote}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {DEMO_EVENTS.map((ev) => (
                        <div
                          key={ev.id}
                          className={`rounded-xl ${theme.surfaceBg} border ${theme.borderColor} overflow-hidden flex flex-col justify-between`}
                        >
                          <div className="relative h-36 overflow-hidden">
                            <ArtImage
                              src={ev.image}
                              alt={ev.title}
                              className={`w-full h-full object-cover ${ev.imagePosition ?? 'object-center'}`}
                              fallbackTitle={ev.title}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                            <div className="absolute bottom-3 left-4 right-4 text-white">
                              <p className="text-[11px] text-[#F7E8BA]">
                                {ev.date} · {ev.time}
                              </p>
                              <h4 className="font-serif text-2xl font-semibold leading-tight">
                                {ev.title}
                              </h4>
                            </div>
                          </div>

                          <div className="p-4 flex flex-col justify-between gap-4 flex-1">
                            <div>
                              <p className={`text-xs font-semibold ${theme.accentText} mb-1`}>
                                {ev.venue}
                              </p>
                              <p className={`text-xs leading-relaxed ${theme.mutedText}`}>
                                {ev.description}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-black/8 flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => handleMapTap(ev.venue)}
                                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${theme.accentText} hover:underline cursor-pointer`}
                              >
                                <MapPin className="w-3.5 h-3.5 text-[#B58E24]" />
                                Venue Map
                              </button>

                              <button
                                type="button"
                                onClick={() => setDressCodeEvent(ev)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${theme.buttonBg} ${theme.buttonText} transition-colors cursor-pointer`}
                              >
                                <Shirt className="w-3.5 h-3.5" />
                                Dress Code
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="max-w-lg mx-auto">
                    {rsvpDone ? (
                      <div className="relative overflow-hidden rounded-2xl bg-white border border-[#D4AF37]/40 p-7 text-center">
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden">
                          {CONFETTI_PIECES.map((p, idx) => (
                            <span
                              key={idx}
                              className="absolute top-2 w-2 h-2 rounded-xs animate-confetti-drop"
                              style={{
                                left: p.left,
                                animationDelay: p.delay,
                                backgroundColor: p.color,
                              }}
                            />
                          ))}
                        </div>
                        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#8A6914]">
                          <Check className="w-6 h-6" />
                        </div>
                        <h4 className="font-serif text-3xl font-semibold text-[#261714]">
                          Thank You, {guestName}!
                        </h4>
                        <p className="mt-2 text-sm text-[#5F4D47]">
                          {attending === 'yes'
                            ? `Your RSVP for ${guestCount} guest(s) has been recorded with love.`
                            : 'Thank you for sending your warm blessings to the couple.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setRsvpDone(false);
                            setGuestName('');
                          }}
                          className="mt-5 px-4 py-2 rounded-lg text-xs font-semibold border border-[#4A0E17]/25 text-[#4A0E17] hover:bg-[#4A0E17]/5 cursor-pointer"
                        >
                          Try Another Sample RSVP
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleRsvpSubmit}
                        className="rounded-2xl bg-white border border-[#D4AF37]/30 p-6 space-y-4"
                      >
                        <div className="text-center pb-3 border-b border-black/8">
                          <h4 className="font-serif text-2xl font-semibold">Kindly Reply — RSVP</h4>
                          <p className={`text-xs mt-1 ${theme.mutedText}`}>
                            Guests confirm attendance in under 10 seconds directly from WhatsApp.
                          </p>
                        </div>

                        {rsvpError && (
                          <p className="text-xs font-medium text-[#4A0E17] bg-[#4A0E17]/8 px-3 py-2 rounded-lg">
                            {rsvpError}
                          </p>
                        )}

                        <div>
                          <label htmlFor="simple-rsvp-name" className="block text-xs font-semibold mb-1">
                            Guest / Family Name
                          </label>
                          <input
                            id="simple-rsvp-name"
                            type="text"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="e.g., Priya & Vikram Patel"
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-[#4A0E17]/20 focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setAttending('yes')}
                            className={`py-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                              attending === 'yes'
                                ? `${theme.buttonBg} ${theme.buttonText} border-transparent`
                                : 'border-[#4A0E17]/20 text-[#5F4D47]'
                            }`}
                          >
                            Joyfully Attending
                          </button>
                          <button
                            type="button"
                            onClick={() => setAttending('no')}
                            className={`py-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                              attending === 'no'
                                ? `${theme.buttonBg} ${theme.buttonText} border-transparent`
                                : 'border-[#4A0E17]/20 text-[#5F4D47]'
                            }`}
                          >
                            Sending Blessings
                          </button>
                        </div>

                        {attending === 'yes' && (
                          <div>
                            <label htmlFor="simple-rsvp-count" className="block text-xs font-semibold mb-1">
                              Number of Guests
                            </label>
                            <select
                              id="simple-rsvp-count"
                              value={guestCount}
                              onChange={(e) => setGuestCount(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-[#4A0E17]/20 focus:outline-none focus:border-[#D4AF37]"
                            >
                              <option value="1">1 Guest</option>
                              <option value="2">2 Guests</option>
                              <option value="3">3 Guests</option>
                              <option value="4">4 Guests (Family)</option>
                            </select>
                          </div>
                        )}

                        <button
                          type="submit"
                          className={`w-full py-3 rounded-xl text-sm font-semibold ${theme.buttonBg} ${theme.buttonText} cursor-pointer`}
                        >
                          Confirm Attendance
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* Dress Code Popup inside Website Preview */}
              {dressCodeEvent && (
                <div
                  role="dialog"
                  aria-modal="true"
                  className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
                >
                  <div className="w-full max-w-md rounded-2xl bg-[#FAF5EC] text-[#261714] border border-[#D4AF37]/60 p-6 shadow-2xl animate-fade-in-scale">
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#4A0E17]/10">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8A6914]">
                          DRESS CODE · {dressCodeEvent.title.toUpperCase()}
                        </p>
                        <h4 className="font-serif text-2xl font-semibold text-[#4A0E17]">
                          {dressCodeEvent.dressCodeTitle}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDressCodeEvent(null)}
                        aria-label="Close dress code"
                        className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="py-5">
                      <div className="grid grid-cols-4 gap-3 mb-4">
                        {dressCodeEvent.swatches.map((sw) => (
                          <div key={sw.name} className="text-center">
                            <div
                              className="w-full aspect-square rounded-xl border border-black/15 mb-1.5"
                              style={{ backgroundColor: sw.hex }}
                            />
                            <p className="text-[11px] font-medium">{sw.name}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs leading-relaxed text-[#5F4D47]">
                        {dressCodeEvent.dressCodeNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDressCodeEvent(null)}
                      className="w-full py-2.5 rounded-lg bg-[#4A0E17] text-[#F7E8BA] text-xs font-semibold cursor-pointer"
                    >
                      Close Palette
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: PLAYABLE 9:16 WEDDING INVITATION VIDEOS               */}
        {/* ============================================================ */}
        {activeCategory === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 animate-fade-in-scale">
            {VIDEO_SAMPLES.map((video) => {
              const isPlaying = playingVideoId === video.id;
              const sceneIdx = videoSceneIndex[video.id] ?? 0;
              const scene = video.scenes[sceneIdx];

              return (
                <div
                  key={video.id}
                  className="rounded-2xl bg-[#1E050A] text-[#FAF5EC] border border-[#D4AF37]/35 p-5 shadow-[0_20px_50px_rgba(30,5,10,0.22)] flex flex-col justify-between"
                >
                  <div>
                    {/* 9:16 Vertical Motion Reel Screen */}
                    <div className="relative aspect-[9/15] rounded-2xl overflow-hidden bg-black border border-[#D4AF37]/40 mb-5">
                      <ArtImage
                        src={video.image}
                        alt={video.title}
                        className={`w-full h-full object-cover ${
                          video.imagePosition ?? 'object-center'
                        } ${isPlaying ? 'animate-ken-burns' : 'scale-100 transition-transform duration-500'}`}
                        fallbackTitle={video.coupleNames}
                      />

                      {/* Luxury Cinematic Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#140307]/95 via-[#140307]/35 to-[#140307]/55" />

                      {/* Top 3-Scene Story Progress Bars */}
                      <div className="absolute top-3 inset-x-3.5 flex items-center gap-1.5 z-10">
                        {video.scenes.map((_, idx) => (
                          <div
                            key={idx}
                            className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden"
                          >
                            <div
                              className="h-full rounded-full bg-[#D4AF37] transition-all duration-500"
                              style={{
                                width:
                                  idx < sceneIdx
                                    ? '100%'
                                    : idx === sceneIdx
                                    ? isPlaying
                                      ? '100%'
                                      : '55%'
                                    : '0%',
                              }}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Top Branding & Duration */}
                      <div className="absolute top-7 inset-x-4 flex items-center justify-between text-[10px] text-[#F7E8BA]/90 z-10">
                        <span className="inline-flex items-center gap-1">
                          <Music className="w-3 h-3 text-[#D4AF37]" />
                          {video.musicMood}
                        </span>
                        <span className="tabular-nums font-semibold">{video.duration}</span>
                      </div>

                      {/* Animated Gilded Video Text Overlay */}
                      <div
                        key={`${video.id}-${sceneIdx}`}
                        className="absolute inset-x-5 bottom-16 text-center z-10 animate-fade-in-scale"
                      >
                        <div className="flex justify-center mb-2">
                          <LotusPixelLogo
                            className="w-5 h-5"
                            accentColor="#D4AF37"
                            strokeColor="#F7E8BA"
                          />
                        </div>
                        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#E9D18C]">
                          {scene.kicker}
                        </p>
                        <h4 className="font-serif text-3xl font-semibold text-[#FAF5EC] leading-tight mt-1">
                          {scene.headline}
                        </h4>
                        <p className="text-xs text-[#FAF5EC]/85 mt-1.5">{scene.subline}</p>
                      </div>

                      {/* Play / Pause & Replay Overlay Controls */}
                      <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between z-10">
                        <button
                          type="button"
                          onClick={() =>
                            setPlayingVideoId(isPlaying ? null : video.id)
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] hover:bg-[#E3BF4B] text-[#1E050A] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5 fill-current" />
                              Pause Preview
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" />
                              Play Reel
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setVideoSceneIndex((prev) => ({ ...prev, [video.id]: 0 }));
                            setPlayingVideoId(video.id);
                          }}
                          aria-label={`Replay ${video.title}`}
                          className="w-8 h-8 rounded-full bg-black/50 border border-[#D4AF37]/40 text-[#F7E8BA] hover:bg-black/75 flex items-center justify-center cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Video Title & Details */}
                    <p className="text-[11px] font-medium text-[#D4AF37] mb-1">{video.category}</p>
                    <h3 className="font-serif text-2xl font-semibold text-[#FAF5EC] leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-xs text-[#FAF5EC]/70 mt-1">
                      {video.coupleNames} · {video.venueLine}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onCustomizeRequest(
                        'Complete Wedding Suite',
                        `I want a Wedding Invitation Video like "${video.title}".`
                      )
                    }
                    className="mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#F7E8BA] border border-[#D4AF37]/45 hover:bg-[#D4AF37]/15 transition-colors cursor-pointer"
                  >
                    Customize This Video
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: DESIGNER E-CARDS & E-KANKOTRI GALLERY                 */}
        {/* ============================================================ */}
        {activeCategory === 'ecards' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 animate-fade-in-scale">
            {ECARD_SAMPLES.map((card) => (
              <div
                key={card.id}
                className="group rounded-2xl bg-white border border-[#D4AF37]/35 p-4 sm:p-5 shadow-[0_14px_40px_rgba(38,23,20,0.08)] flex flex-col justify-between"
              >
                <div>
                  {/* Tactile 3:4 Wedding Card Artwork with Gilded Editorial Overlay */}
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#1E050A] border border-[#D4AF37]/30 mb-5">
                    <ArtImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      fallbackTitle={card.title}
                    />

                    {/* Subtle readable overlay tailored to each card */}
                    <div
                      className={`absolute inset-0 ${
                        card.themeVariant === 'emerald-gold'
                          ? 'bg-[#082119]/45'
                          : card.themeVariant === 'velvet-ivory'
                          ? 'bg-gradient-to-t from-[#1E050A]/85 via-[#1E050A]/25 to-[#1E050A]/25'
                          : 'bg-gradient-to-t from-[#261207]/90 via-[#261207]/40 to-[#261207]/25'
                      }`}
                    />

                    {/* Center/Bottom Calligraphic Wedding Card Text */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-between text-center text-[#FAF5EC]">
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#F7E8BA] drop-shadow">
                        {card.blessingLine}
                      </p>

                      <div className="px-2">
                        <p className="text-[11px] text-[#FAF5EC]/90 leading-snug mb-1.5 drop-shadow">
                          {card.parentsLine}
                        </p>
                        <h4 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#F7E8BA] leading-none drop-shadow">
                          {card.coupleNames}
                        </h4>
                        <div className="w-10 h-px bg-[#D4AF37]/80 mx-auto my-2.5" />
                        <p className="text-xs font-medium text-[#FAF5EC] drop-shadow">
                          {card.dateLine}
                        </p>
                        <p className="text-[11px] text-[#F7E8BA]/90 mt-0.5 drop-shadow">
                          {card.venueLine}
                        </p>
                      </div>

                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => setInspectedCard(card)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E050A]/80 hover:bg-[#1E050A] border border-[#D4AF37]/60 text-[11px] font-semibold text-[#F7E8BA] transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                          Inspect Full Card
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#8A6914] mb-1">{card.styleLabel}</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#261714] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#5F4D47] mt-1">{card.aspectNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onCustomizeRequest(
                      'Digital E-Card & E-Kankotri',
                      `I would like to customize the "${card.title}" E-Card.`
                    )
                  }
                  className="mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#F7E8BA] bg-[#4A0E17] hover:bg-[#360910] border border-[#D4AF37]/35 transition-colors cursor-pointer"
                >
                  Customize This Card (From ₹1,500)
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Luxury E-Card Lightbox Modal */}
      {inspectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectedCard.title}
          onClick={() => setInspectedCard(null)}
          className="fixed inset-0 z-50 bg-[#140307]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl overflow-hidden bg-[#1E050A] border-2 border-[#D4AF37]/65 shadow-[0_30px_90px_rgba(0,0,0,0.65)] animate-fade-in-scale"
          >
            <button
              type="button"
              onClick={() => setInspectedCard(null)}
              aria-label="Close card preview"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-[#F7E8BA] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[3/4] w-full">
              <ArtImage
                src={inspectedCard.image}
                alt={inspectedCard.title}
                className="w-full h-full object-cover"
                fallbackTitle={inspectedCard.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140307]/90 via-[#140307]/35 to-[#140307]/35" />
              <div className="absolute inset-0 p-7 flex flex-col justify-between text-center text-[#FAF5EC]">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#F7E8BA]">
                  {inspectedCard.blessingLine}
                </p>
                <div>
                  <p className="text-xs text-[#FAF5EC]/90 mb-2">{inspectedCard.parentsLine}</p>
                  <h4 className="font-serif text-4xl font-semibold text-[#F7E8BA]">
                    {inspectedCard.coupleNames}
                  </h4>
                  <div className="w-12 h-px bg-[#D4AF37] mx-auto my-3" />
                  <p className="text-sm font-medium text-[#FAF5EC]">{inspectedCard.dateLine}</p>
                  <p className="text-xs text-[#F7E8BA]/90 mt-1">{inspectedCard.venueLine}</p>
                </div>
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#E9D18C]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Customized with your family details &amp; Google Maps link</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#1E050A] border-t border-[#D4AF37]/25 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const title = inspectedCard.title;
                  setInspectedCard(null);
                  onCustomizeRequest(
                    'Digital E-Card & E-Kankotri',
                    `I want to customize "${title}".`
                  );
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E2BE4C] text-[#1E050A] text-xs font-semibold cursor-pointer"
              >
                Order This E-Card on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
