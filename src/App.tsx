import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ComparisonSection } from './components/ComparisonSection';
import { LiveDemoSection, DemoTabId } from './components/LiveDemoSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PricingSection } from './components/PricingSection';
import { ProcessAndFaqSection } from './components/ProcessAndFaqSection';
import { InquiryModal } from './components/InquiryModal';
import { Footer } from './components/Footer';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('Custom Wedding Invitation Website');
  const [demoTab, setDemoTab] = useState<DemoTabId>('events');

  const openInquiry = (pkgName?: string) => {
    if (pkgName) {
      setSelectedPackage(pkgName);
    }
    setInquiryOpen(true);
  };

  const handleExploreDemo = (focusTab?: DemoTabId) => {
    if (focusTab) {
      setDemoTab(focusTab);
    }
    const demoEl = document.getElementById('live-demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F0] text-[#2C1E1A] flex flex-col">
      <Navbar onBookDate={() => openInquiry('Custom Wedding Invitation Website')} />

      <main className="flex-1">
        <HeroSection onExploreDemo={handleExploreDemo} />

        <ComparisonSection />

        <LiveDemoSection
          activeTab={demoTab}
          onTabChange={setDemoTab}
          onBookCustom={() => openInquiry('Custom Wedding Invitation Website')}
        />

        <FeaturesSection />

        <PricingSection onSelectPackage={(pkg) => openInquiry(pkg)} />

        <ProcessAndFaqSection onStartProject={() => openInquiry('Custom Wedding Invitation Website')} />
      </main>

      <Footer onBookDate={() => openInquiry('Custom Wedding Invitation Website')} />

      {/* Discreet Floating WhatsApp / Quote CTA */}
      <button
        type="button"
        onClick={() => openInquiry('Custom Wedding Invitation Website')}
        aria-label="Chat on WhatsApp or Get a Quote"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#24060B] hover:bg-[#3A0A12] text-[#F3E5AB] border border-[#D4AF37]/60 shadow-[0_12px_32px_rgba(36,6,11,0.34)] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
        <span className="text-xs font-semibold tracking-wide">Chat on WhatsApp</span>
      </button>

      <InquiryModal
        isOpen={inquiryOpen}
        initialPackage={selectedPackage}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
