import React, { useState, useMemo, useEffect } from 'react';
import {
  Smartphone,
  Monitor,
  Lock,
  Unlock,
  MapPin,
  CalendarPlus,
  BellRing,
  Shirt,
  Check,
  X,
  Clock,
  Navigation,
  CloudSun,
  Plane,
  Copy,
  CheckCircle2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  DEMO_THEMES,
  DEMO_EVENTS,
  DemoThemeId,
  GuestPassType,
  WeddingEvent,
} from '../data/weddingData';
import { ArtImage, LotusPixelDivider, LotusPixelLogo } from './BrandMotifs';

export type DemoTabId = 'events' | 'rsvp' | 'guide';

interface LiveDemoSectionProps {
  activeTab: DemoTabId;
  onTabChange: (tab: DemoTabId) => void;
  onBookCustom: () => void;
}

const CONFETTI_PIECES = [
  { left: '14%', delay: '0ms', color: '#D4AF37', size: 'w-2 h-2' },
  { left: '26%', delay: '80ms', color: '#4A0E17', size: 'w-1.5 h-3' },
  { left: '38%', delay: '40ms', color: '#F3E5AB', size: 'w-2.5 h-2.5' },
  { left: '50%', delay: '120ms', color: '#D4AF37', size: 'w-2 h-2' },
  { left: '62%', delay: '60ms', color: '#B58E24', size: 'w-1.5 h-2.5' },
  { left: '74%', delay: '100ms', color: '#4A0E17', size: 'w-2 h-2' },
  { left: '84%', delay: '20ms', color: '#F3E5AB', size: 'w-2 h-2' },
];

export const LiveDemoSection: React.FC<LiveDemoSectionProps> = ({
  activeTab,
  onTabChange,
  onBookCustom,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<DemoThemeId>('royal-maroon');
  const [deviceView, setDeviceView] = useState<'mobile' | 'desktop'>('desktop');
  const [guestPass, setGuestPass] = useState<GuestPassType>('close-family');

  // Inside-preview interactive overlays & feedback
  const [dressCodeEvent, setDressCodeEvent] = useState<WeddingEvent | null>(null);
  const [mapsOpen, setMapsOpen] = useState(false);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [utilityToast, setUtilityToast] = useState<string | null>(null);

  // Smart RSVP interactive state
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'haldi',
    'mehndi',
    'mandap',
    'reception',
  ]);
  const [dietary, setDietary] = useState('Vegetarian');
  const [coupleNote, setCoupleNote] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState<{
    name: string;
    attending: 'yes' | 'no';
    count: string;
    events: string[];
    dietary: string;
  } | null>(null);

  const theme = DEMO_THEMES[selectedTheme];

  const visibleEvents = useMemo(() => {
    if (guestPass === 'close-family') return DEMO_EVENTS;
    return DEMO_EVENTS.filter((e) => e.accessLevel === 'all-guests');
  }, [guestPass]);

  // Keep RSVP checked events synced with current Guest Pass permissions
  useEffect(() => {
    const allowedIds = visibleEvents.map((e) => e.id);
    setSelectedEvents((prev) => {
      const filtered = prev.filter((id) => allowedIds.includes(id));
      return filtered.length > 0 ? filtered : allowedIds;
    });
  }, [visibleEvents]);

  const showUtilityFeedback = (message: string) => {
    setUtilityToast(message);
    window.setTimeout(() => {
      setUtilityToast((current) => (current === message ? null : current));
    }, 3400);
  };

  const handleDownloadCalendar = () => {
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mangal Pixel//Wedding Demo//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${theme.coupleNames} — Wedding Celebrations`,
      'DTSTART:20270212T050000Z',
      'DTEND:20270214T183000Z',
      `LOCATION:${theme.locationHeadline}`,
      `DESCRIPTION:Interactive wedding invite preview crafted by Mangal Pixel.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${theme.coupleNames.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-wedding.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showUtilityFeedback(`Calendar file saved for ${theme.coupleNames}`);
  };

  const handleWhatsAppReminder = () => {
    showUtilityFeedback('WhatsApp reminder preview enabled — alerts 2 hrs before each event');
  };

  const handleCopyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText('24.5764° N, 73.6835° E — City Palace Gate 1');
      setCopiedCoords(true);
      window.setTimeout(() => setCopiedCoords(false), 2000);
    } catch {
      setCopiedCoords(true);
      window.setTimeout(() => setCopiedCoords(false), 2000);
    }
  };

  const toggleEventSelection = (eventId: string) => {
    setSelectedEvents((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setRsvpError('Please enter your full name to confirm your RSVP.');
      return;
    }
    if (attending === 'yes' && selectedEvents.length === 0) {
      setRsvpError('Please select at least one celebration you plan to attend.');
      return;
    }
    setRsvpError('');
    setRsvpSubmitted({
      name: trimmed,
      attending,
      count: guestCount,
      events: visibleEvents
        .filter((ev) => selectedEvents.includes(ev.id))
        .map((ev) => ev.title),
      dietary,
    });
  };

  const isMobileFrame = deviceView === 'mobile';

  return (
    <section id="live-demo" className="py-18 sm:py-24 lg:py-28 bg-[#FDF8F0] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-xs font-medium tracking-[0.14em] text-[#8A6914] mb-3">
            Interactive Live Previewer
          </p>
          <h2
            className="font-serif text-3xl sm:text-[44px] font-semibold leading-[1.1] text-[#2C1E1A]"
            style={{ textWrap: 'balance' }}
          >
            Tap Through a Live Wedding Website Right Here.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#62504A] leading-relaxed">
            Switch themes, test guest-specific event privacy, inspect dress code swatches, and
            submit a live RSVP — exactly as your wedding guests will experience it.
          </p>
          <LotusPixelDivider className="mt-6" />
        </div>

        {/* Studio Control Bar: Theme Switcher + Device Toggle + Guest Pass Simulator */}
        <div className="max-w-5xl mx-auto mb-8 rounded-2xl bg-white border border-[#4A0E17]/12 p-4 sm:p-5 shadow-[0_6px_28px_rgba(74,14,23,0.05)]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-[#4A0E17]/10">
            {/* Theme Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="text-xs font-semibold text-[#62504A] whitespace-nowrap">
                Theme Style:
              </span>
              <div
                role="tablist"
                aria-label="Wedding theme selector"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#FDF8F0] border border-[#4A0E17]/10"
              >
                {(Object.keys(DEMO_THEMES) as DemoThemeId[]).map((id) => {
                  const item = DEMO_THEMES[id];
                  const active = selectedTheme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTheme(id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#4A0E17] text-[#F3E5AB] shadow-sm'
                          : 'text-[#62504A] hover:text-[#2C1E1A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Device View Toggle (visible on md+ screens) */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-[#62504A] whitespace-nowrap">
                Preview:
              </span>
              <div className="inline-flex p-1 rounded-xl bg-[#FDF8F0] border border-[#4A0E17]/10">
                <button
                  type="button"
                  onClick={() => setDeviceView('mobile')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    deviceView === 'mobile'
                      ? 'bg-[#4A0E17] text-[#F3E5AB]'
                      : 'text-[#62504A] hover:text-[#2C1E1A]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Mobile View
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView('desktop')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    deviceView === 'desktop'
                      ? 'bg-[#4A0E17] text-[#F3E5AB]'
                      : 'text-[#62504A] hover:text-[#2C1E1A]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Desktop View
                </button>
              </div>
            </div>
          </div>

          {/* Guest Pass / PIN Lock Simulation Row */}
          <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#4A0E17]/8 text-[#4A0E17] flex items-center justify-center shrink-0">
                {guestPass === 'close-family' ? (
                  <Unlock className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-[#2C1E1A]">
                  PIN-Protected Guest Pass Simulation
                </p>
                <p className="text-xs text-[#62504A]">
                  Toggle guest tier to see how private ceremonies stay hidden from colleagues.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-xl bg-[#FDF8F0] border border-[#4A0E17]/12">
              <button
                type="button"
                onClick={() => setGuestPass('close-family')}
                className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  guestPass === 'close-family'
                    ? 'bg-[#D4AF37] text-[#24060B] shadow-sm'
                    : 'text-[#62504A] hover:text-[#2C1E1A]'
                }`}
              >
                View as Close Family (All 4 Events)
              </button>
              <button
                type="button"
                onClick={() => setGuestPass('office-colleague')}
                className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  guestPass === 'office-colleague'
                    ? 'bg-[#D4AF37] text-[#24060B] shadow-sm'
                    : 'text-[#62504A] hover:text-[#2C1E1A]'
                }`}
              >
                View as Office Colleague (Reception Only)
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Embedded Preview Frame */}
        <div className="flex justify-center">
          <div
            className={`w-full transition-all duration-300 ${
              isMobileFrame
                ? 'max-w-[410px] rounded-[2.5rem] bg-[#1C0B0E] p-3 shadow-[0_28px_70px_rgba(36,6,11,0.22)] border border-[#D4AF37]/35'
                : 'max-w-5xl rounded-2xl bg-[#1C0B0E] p-2.5 sm:p-3 shadow-[0_28px_70px_rgba(36,6,11,0.18)] border border-[#D4AF37]/30'
            }`}
          >
            {/* Device Chrome Top Bar */}
            {isMobileFrame ? (
              <div className="flex items-center justify-between px-5 pt-1 pb-2.5 text-[11px] text-[#FDF8F0]/75">
                <span className="font-medium tabular-nums">9:41</span>
                <span className="w-20 h-4 rounded-full bg-black/70 border border-white/10" />
                <span className="text-[10px] text-[#F3E5AB]">
                  {guestPass === 'close-family' ? 'PIN #FAM' : 'PIN #CORP'}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4 px-3 pb-2.5 pt-0.5 text-xs text-[#FDF8F0]/70">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FDF8F0]/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FDF8F0]/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FDF8F0]/25" />
                </div>
                <div className="flex-1 max-w-md mx-auto bg-white/10 rounded-md px-3 py-1 text-center text-[11px] text-[#F3E5AB]/90 truncate">
                  https://{theme.coupleNames.toLowerCase().replace(/[^a-z]+/g, '')}.mangalpixel.in/?pass=
                  {guestPass === 'close-family' ? 'family' : 'reception'}
                </div>
                <span className="hidden sm:inline text-[11px] text-[#F3E5AB]/80 whitespace-nowrap">
                  {guestPass === 'close-family' ? 'Close Family Pass' : 'Colleague Pass'}
                </span>
              </div>
            )}

            {/* Embedded Wedding Website Canvas */}
            <div
              className={`relative overflow-hidden ${
                isMobileFrame ? 'rounded-[1.9rem]' : 'rounded-xl'
              } ${theme.pageBg} ${theme.primaryText} transition-colors duration-300`}
            >
              {/* Simulated Utility Toast */}
              {utilityToast && (
                <div
                  role="status"
                  className="absolute top-3 left-1/2 -translate-x-1/2 z-30 max-w-[92%] px-4 py-2.5 rounded-xl bg-[#24060B] text-[#F3E5AB] border border-[#D4AF37]/45 shadow-xl text-xs font-medium flex items-center gap-2 animate-fade-in-scale"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{utilityToast}</span>
                </div>
              )}

              {/* Embedded Wedding Hero Header */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden">
                <ArtImage
                  src={theme.heroImage}
                  alt={`${theme.coupleNames} ${theme.label} wedding website banner`}
                  className={`w-full h-full object-cover ${theme.heroImagePosition} transition-all duration-500`}
                  fallbackTitle={theme.coupleNames}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

                <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8 text-white">
                  <div className="flex items-center justify-between text-xs text-white/85">
                    <span className="font-serif tracking-[0.2em] text-sm font-semibold text-[#F3E5AB]">
                      {theme.monogram}
                    </span>
                    <span className="text-[11px] font-medium tracking-wide text-white/90">
                      {theme.cityTag} · {guestPass === 'close-family' ? 'Family Invite' : 'Reception Invite'}
                    </span>
                  </div>

                  <div className="text-center max-w-xl mx-auto">
                    <p className="text-[11px] tracking-[0.22em] text-[#F3E5AB] font-medium mb-1">
                      TOGETHER WITH THEIR FAMILIES
                    </p>
                    <h3 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                      {theme.coupleNames}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 mt-1.5">
                      {theme.dateHeadline} &nbsp;·&nbsp; {theme.locationHeadline}
                    </p>
                  </div>
                </div>
              </div>

              {/* One-Tap Utility Bar inside Preview */}
              <div
                className={`${theme.subtleBandBg} border-b ${theme.borderColor} px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMapsOpen(true)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${theme.surfaceBg} border ${theme.borderColor} ${theme.primaryText} hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#B58E24]" />
                    Google Maps Pin
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadCalendar}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${theme.surfaceBg} border ${theme.borderColor} ${theme.primaryText} hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap`}
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#B58E24]" />
                    Add to Calendar
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppReminder}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${theme.surfaceBg} border ${theme.borderColor} ${theme.primaryText} hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap`}
                  >
                    <BellRing className="w-3.5 h-3.5 text-[#B58E24]" />
                    WhatsApp Reminder
                  </button>
                </div>

                {/* Inner Preview Navigation Tabs */}
                <div className="flex items-center gap-1 p-1 rounded-lg bg-black/5">
                  {[
                    { id: 'events' as const, label: `Events (${visibleEvents.length})` },
                    { id: 'rsvp' as const, label: 'Smart RSVP' },
                    { id: 'guide' as const, label: 'Guest Guide' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onTabChange(tab.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        activeTab === tab.id
                          ? `${theme.buttonBg} ${theme.buttonText} shadow-sm`
                          : `${theme.mutedText} hover:opacity-100`
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Preview Body */}
              <div
                className={`p-5 sm:p-7 demo-scroll overflow-y-auto ${
                  isMobileFrame ? 'max-h-[560px]' : 'max-h-[600px]'
                }`}
              >
                {/* TAB 1: EVENTS */}
                {activeTab === 'events' && (
                  <div className="space-y-5 animate-fade-in-scale">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <p className={`text-xs font-medium ${theme.mutedText}`}>
                          {theme.welcomeNote}
                        </p>
                      </div>
                    </div>

                    {/* Privacy Notice when Colleague Pass is active */}
                    {guestPass === 'office-colleague' && (
                      <div className="rounded-xl p-4 bg-[#24060B] text-[#FDF8F0] border border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-[#F3E5AB]">
                              Colleague Guest Pass Active — 3 Private Family Events Hidden
                            </p>
                            <p className="text-xs text-[#FDF8F0]/80 mt-0.5">
                              Haldi Carnival, Mehndi Night, and Mandap Muhurat are automatically
                              hidden for this link. Only the Grand Reception is visible.
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setGuestPass('close-family')}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#D4AF37] text-[#24060B] hover:bg-[#C39E2C] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                        >
                          Unlock All 4 Events
                        </button>
                      </div>
                    )}

                    {/* Events Grid */}
                    <div
                      className={`grid gap-4 ${
                        isMobileFrame || visibleEvents.length === 1
                          ? 'grid-cols-1'
                          : 'grid-cols-1 md:grid-cols-2'
                      }`}
                    >
                      {visibleEvents.map((ev) => (
                        <article
                          key={ev.id}
                          className={`rounded-xl ${theme.surfaceBg} border ${theme.borderColor} overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5`}
                        >
                          <div className="relative h-36 w-full overflow-hidden">
                            <ArtImage
                              src={ev.image}
                              alt={`${ev.title} celebration artwork`}
                              className={`w-full h-full object-cover ${ev.imagePosition ?? 'object-center'}`}
                              fallbackTitle={ev.title}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                              <div>
                                <p className="text-[11px] font-medium text-[#F3E5AB]">
                                  {ev.date} · {ev.time}
                                </p>
                                <h4 className="font-serif text-2xl font-semibold leading-tight">
                                  {ev.title}
                                </h4>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                            <div className="space-y-2">
                              <p className={`text-xs font-semibold ${theme.accentText}`}>
                                {ev.venue} &nbsp;·&nbsp; {ev.venueArea}
                              </p>
                              <p className={`text-xs leading-relaxed ${theme.mutedText}`}>
                                {ev.description}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-black/8 flex flex-wrap items-center justify-between gap-2">
                              {/* Mini Swatch Preview */}
                              <div className="flex items-center gap-1.5">
                                {ev.swatches.map((sw) => (
                                  <span
                                    key={sw.name}
                                    title={sw.name}
                                    className="w-4 h-4 rounded-full border border-black/15"
                                    style={{ backgroundColor: sw.hex }}
                                  />
                                ))}
                                <span className={`text-[11px] ml-1 ${theme.mutedText}`}>
                                  {ev.dressCodeTitle}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => setDressCodeEvent(ev)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${theme.buttonBg} ${theme.buttonText} transition-colors cursor-pointer whitespace-nowrap`}
                              >
                                <Shirt className="w-3.5 h-3.5" />
                                View Dress Code
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: SMART RSVP FORM */}
                {activeTab === 'rsvp' && (
                  <div className="max-w-xl mx-auto animate-fade-in-scale">
                    {rsvpSubmitted ? (
                      <div
                        className={`relative overflow-hidden rounded-2xl ${theme.surfaceBg} border ${theme.borderColor} p-6 sm:p-8 text-center`}
                      >
                        {/* Subtle animated gold confetti particles */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden">
                          {CONFETTI_PIECES.map((piece, idx) => (
                            <span
                              key={idx}
                              className={`absolute top-2 rounded-xs animate-confetti-drop ${piece.size}`}
                              style={{
                                left: piece.left,
                                animationDelay: piece.delay,
                                backgroundColor: piece.color,
                              }}
                            />
                          ))}
                        </div>

                        <div className="relative z-10">
                          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#8A6914]">
                            <Check className="w-7 h-7" />
                          </div>

                          <p className="text-xs font-semibold tracking-[0.14em] text-[#8A6914] mb-1">
                            RSVP CONFIRMED &amp; SYNCED
                          </p>
                          <h4 className="font-serif text-3xl font-semibold mb-2">
                            Thank You, {rsvpSubmitted.name}!
                          </h4>
                          <p className={`text-sm ${theme.mutedText} max-w-md mx-auto mb-5`}>
                            {rsvpSubmitted.attending === 'yes'
                              ? `We cannot wait to celebrate with your party of ${rsvpSubmitted.count}. Your response has been recorded for ${rsvpSubmitted.events.join(', ')} (${rsvpSubmitted.dietary}).`
                              : 'We will miss celebrating with you in person and thank you for sending your warm blessings.'}
                          </p>

                          <div className="flex flex-wrap items-center justify-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setRsvpSubmitted(null);
                                setGuestName('');
                                setCoupleNote('');
                              }}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold border ${theme.borderColor} ${theme.primaryText} hover:border-[#D4AF37] transition-colors cursor-pointer`}
                            >
                              Submit Another Test RSVP
                            </button>
                            <button
                              type="button"
                              onClick={onBookCustom}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold ${theme.buttonBg} ${theme.buttonText} cursor-pointer`}
                            >
                              Build This For My Wedding
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleRsvpSubmit}
                        className={`rounded-2xl ${theme.surfaceBg} border ${theme.borderColor} p-5 sm:p-7 space-y-5`}
                      >
                        <div className="flex items-start justify-between gap-4 border-b border-black/8 pb-4">
                          <div>
                            <h4 className="font-serif text-2xl sm:text-[28px] font-semibold leading-tight">
                              Kindly Reply — RSVP
                            </h4>
                            <p className={`text-xs mt-1 ${theme.mutedText}`}>
                              Responses sync automatically to the family&apos;s Google Sheet.
                            </p>
                          </div>
                          <LotusPixelLogo
                            className="w-6 h-6 shrink-0"
                            accentColor="#D4AF37"
                            strokeColor={theme.accentHex}
                          />
                        </div>

                        {rsvpError && (
                          <div
                            role="alert"
                            className="px-3.5 py-2.5 rounded-lg bg-[#4A0E17]/8 border border-[#4A0E17]/25 text-xs font-medium text-[#4A0E17]"
                          >
                            {rsvpError}
                          </div>
                        )}

                        {/* Guest Name */}
                        <div>
                          <label
                            htmlFor="demo-guest-name"
                            className="block text-xs font-semibold mb-1.5"
                          >
                            Guest Name / Family Name
                          </label>
                          <input
                            id="demo-guest-name"
                            type="text"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="e.g., Priya & Vikram Sharma"
                            className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-transparent border ${theme.borderColor} focus:outline-none focus:border-[#D4AF37]`}
                          />
                        </div>

                        {/* Attending Yes / No */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <span className="block text-xs font-semibold mb-1.5">
                              Will you be joining us?
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => setAttending('yes')}
                                className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                  attending === 'yes'
                                    ? `${theme.buttonBg} ${theme.buttonText} border-transparent`
                                    : `${theme.borderColor} ${theme.mutedText}`
                                }`}
                              >
                                Joyfully Accepts
                              </button>
                              <button
                                type="button"
                                onClick={() => setAttending('no')}
                                className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                  attending === 'no'
                                    ? `${theme.buttonBg} ${theme.buttonText} border-transparent`
                                    : `${theme.borderColor} ${theme.mutedText}`
                                }`}
                              >
                                Regrets
                              </button>
                            </div>
                          </div>

                          {attending === 'yes' && (
                            <div>
                              <label
                                htmlFor="demo-guest-count"
                                className="block text-xs font-semibold mb-1.5"
                              >
                                Guests in Party
                              </label>
                              <div className="relative">
                                <Users className="w-4 h-4 text-[#B58E24] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <select
                                  id="demo-guest-count"
                                  value={guestCount}
                                  onChange={(e) => setGuestCount(e.target.value)}
                                  className={`w-full pl-9 pr-3 py-2.5 rounded-lg text-xs font-semibold bg-transparent border ${theme.borderColor} focus:outline-none focus:border-[#D4AF37]`}
                                >
                                  <option value="1">1 Guest</option>
                                  <option value="2">2 Guests</option>
                                  <option value="3">3 Guests</option>
                                  <option value="4">4 Guests (Family)</option>
                                </select>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Events Attending (filtered by Guest Pass) */}
                        {attending === 'yes' && (
                          <>
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold">
                                  Select Events Attending
                                </span>
                                <span className={`text-[11px] ${theme.mutedText}`}>
                                  {guestPass === 'close-family'
                                    ? 'All 4 family events unlocked'
                                    : 'Colleague pass · Reception only'}
                                </span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {visibleEvents.map((ev) => {
                                  const checked = selectedEvents.includes(ev.id);
                                  return (
                                    <button
                                      key={ev.id}
                                      type="button"
                                      onClick={() => toggleEventSelection(ev.id)}
                                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                                        checked
                                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                                          : `${theme.borderColor} opacity-75 hover:opacity-100`
                                      }`}
                                    >
                                      <div>
                                        <p className="text-xs font-semibold">{ev.title}</p>
                                        <p className={`text-[11px] ${theme.mutedText}`}>{ev.date}</p>
                                      </div>
                                      <span
                                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                                          checked
                                            ? 'bg-[#4A0E17] border-[#4A0E17] text-[#F3E5AB]'
                                            : 'border-black/25'
                                        }`}
                                      >
                                        {checked && <Check className="w-3 h-3" />}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Dietary Preference */}
                            <div>
                              <span className="block text-xs font-semibold mb-1.5">
                                Dietary Preference
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {['Vegetarian', 'Jain (No Onion/Garlic)', 'Vegan', 'No Preference'].map(
                                  (option) => (
                                    <button
                                      key={option}
                                      type="button"
                                      onClick={() => setDietary(option)}
                                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                                        dietary === option
                                          ? `${theme.buttonBg} ${theme.buttonText} border-transparent`
                                          : `${theme.borderColor} ${theme.mutedText}`
                                      }`}
                                    >
                                      {option}
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          </>
                        )}

                        {/* Optional Blessing */}
                        <div>
                          <label
                            htmlFor="demo-note"
                            className="block text-xs font-semibold mb-1.5"
                          >
                            Blessing or Song Request (Optional)
                          </label>
                          <input
                            id="demo-note"
                            type="text"
                            value={coupleNote}
                            onChange={(e) => setCoupleNote(e.target.value)}
                            placeholder="e.g., Wishing you both a lifetime of laughter!"
                            className={`w-full px-3.5 py-2.5 rounded-lg text-sm bg-transparent border ${theme.borderColor} focus:outline-none focus:border-[#D4AF37]`}
                          />
                        </div>

                        <button
                          type="submit"
                          className={`w-full py-3 px-5 rounded-lg text-sm font-semibold ${theme.buttonBg} ${theme.buttonText} transition-colors cursor-pointer`}
                        >
                          Confirm Attendance
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* TAB 3: GUEST GUIDE */}
                {activeTab === 'guide' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in-scale">
                    <div className={`rounded-xl ${theme.surfaceBg} border ${theme.borderColor} p-5`}>
                      <CloudSun className="w-5 h-5 text-[#B58E24] mb-3" />
                      <h4 className="font-serif text-xl font-semibold mb-1.5">
                        Weather &amp; Packing
                      </h4>
                      <p className={`text-xs leading-relaxed ${theme.mutedText}`}>
                        {theme.weatherSummary}
                      </p>
                    </div>

                    <div className={`rounded-xl ${theme.surfaceBg} border ${theme.borderColor} p-5`}>
                      <Plane className="w-5 h-5 text-[#B58E24] mb-3" />
                      <h4 className="font-serif text-xl font-semibold mb-1.5">
                        Airport &amp; Shuttles
                      </h4>
                      <p className={`text-xs leading-relaxed ${theme.mutedText}`}>
                        {theme.airportNote}
                      </p>
                    </div>

                    <div className={`rounded-xl ${theme.surfaceBg} border ${theme.borderColor} p-5`}>
                      <Navigation className="w-5 h-5 text-[#B58E24] mb-3" />
                      <h4 className="font-serif text-xl font-semibold mb-1.5">
                        Valet &amp; Gate Pin
                      </h4>
                      <p className={`text-xs leading-relaxed ${theme.mutedText} mb-3`}>
                        Direct portico valet at {theme.locationHeadline}. Buggy service runs every
                        5 minutes for elders.
                      </p>
                      <button
                        type="button"
                        onClick={() => setMapsOpen(true)}
                        className={`text-xs font-semibold underline underline-offset-4 ${theme.accentText} cursor-pointer`}
                      >
                        Open Venue Directions
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* INSIDE PREVIEW POPUP: Dress Code Swatch Sheet */}
              {dressCodeEvent && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${dressCodeEvent.title} dress code guide`}
                  className="absolute inset-0 z-30 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
                >
                  <div className="w-full max-w-md rounded-2xl bg-[#FDF8F0] text-[#2C1E1A] border border-[#D4AF37]/50 p-6 shadow-2xl animate-fade-in-scale">
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#4A0E17]/10">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8A6914]">
                          WARDROBE PALETTE · {dressCodeEvent.title.toUpperCase()}
                        </p>
                        <h4 className="font-serif text-2xl font-semibold text-[#4A0E17] mt-0.5">
                          {dressCodeEvent.dressCodeTitle}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDressCodeEvent(null)}
                        aria-label="Close dress code guide"
                        className="w-8 h-8 rounded-full hover:bg-[#4A0E17]/8 flex items-center justify-center text-[#4A0E17] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="py-5">
                      <p className="text-xs font-semibold text-[#62504A] mb-3">
                        Recommended Color Swatches
                      </p>
                      <div className="grid grid-cols-4 gap-3 mb-5">
                        {dressCodeEvent.swatches.map((swatch) => (
                          <div key={swatch.name} className="text-center">
                            <div
                              className="w-full aspect-square rounded-xl border border-black/15 shadow-xs mb-1.5"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <p className="text-[11px] font-medium text-[#2C1E1A] leading-tight">
                              {swatch.name}
                            </p>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs leading-relaxed text-[#2C1E1A] mb-3">
                        {dressCodeEvent.dressCodeNote}
                      </p>

                      <div className="rounded-lg bg-[#F6EDE0] px-3.5 py-2.5 flex items-start gap-2 text-xs text-[#62504A]">
                        <Clock className="w-3.5 h-3.5 text-[#8A6914] shrink-0 mt-0.5" />
                        <span>{dressCodeEvent.weatherTip}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDressCodeEvent(null)}
                      className="w-full py-2.5 rounded-lg bg-[#4A0E17] hover:bg-[#380910] text-xs font-semibold text-[#F3E5AB] transition-colors cursor-pointer"
                    >
                      Got It — Back to Events
                    </button>
                  </div>
                </div>
              )}

              {/* INSIDE PREVIEW POPUP: Google Maps & Valet Sheet */}
              {mapsOpen && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Venue location and valet map details"
                  className="absolute inset-0 z-30 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
                >
                  <div className="w-full max-w-md rounded-2xl bg-[#FDF8F0] text-[#2C1E1A] border border-[#D4AF37]/50 p-6 shadow-2xl animate-fade-in-scale">
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#4A0E17]/10">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8A6914]">
                          ONE-TAP VENUE &amp; VALET PIN
                        </p>
                        <h4 className="font-serif text-2xl font-semibold text-[#4A0E17] mt-0.5">
                          {theme.locationHeadline}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMapsOpen(false)}
                        aria-label="Close venue map details"
                        className="w-8 h-8 rounded-full hover:bg-[#4A0E17]/8 flex items-center justify-center text-[#4A0E17] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="py-4 space-y-3">
                      <div className="rounded-xl bg-[#F6EDE0] border border-[#4A0E17]/10 p-4 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#4A0E17]">GPS Coordinates</span>
                          <span className="font-mono text-[#62504A] tabular-nums">
                            24.5764° N, 73.6835° E
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#4A0E17]">Valet Drop-Off</span>
                          <span className="text-[#62504A]">Royal Forecourt · Gate 1</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#4A0E17]">Airport Transfer</span>
                          <span className="text-[#62504A]">35 mins via shuttle</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleCopyCoordinates}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-[#4A0E17]/25 text-xs font-semibold text-[#4A0E17] hover:bg-[#4A0E17]/5 transition-colors cursor-pointer"
                        >
                          {copiedCoords ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#8A6914]" />
                              Copied Pin
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Pin
                            </>
                          )}
                        </button>
                        <a
                          href="https://maps.google.com/?q=City+Palace+Udaipur"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#4A0E17] hover:bg-[#380910] text-xs font-semibold text-[#F3E5AB] transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                          Open Google Maps
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
