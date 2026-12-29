import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OfferingsSection } from './components/OfferingsSection';
import { ECardTemplatesSection } from './components/ECardTemplatesSection';
import { StudioShowcaseSection } from './components/StudioShowcaseSection';
import { PricingSection } from './components/PricingSection';
import { ProcessAndFaqSection } from './components/ProcessAndFaqSection';
import { InquiryModal } from './components/InquiryModal';
import { Footer } from './components/Footer';
import { ShowcaseCategory } from './data/weddingData';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('Wedding Invitation Website');
  const [prefilledNote, setPrefilledNote] = useState('');
  const [galleryCategory, setGalleryCategory] = useState<ShowcaseCategory>('websites');

  const openInquiry = (pkgName?: string, note = '') => {
    if (pkgName) {
      setSelectedPackage(pkgName);
    }
    setPrefilledNote(note);
    setInquiryOpen(true);
  };

  const handleJumpToCreation = (category: ShowcaseCategory) => {
    if (category === 'ecards') {
      const templatesEl = document.getElementById('templates');
      if (templatesEl) {
        templatesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    setGalleryCategory(category);
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF5E9] text-[#2A1612] flex flex-col">
      <Navbar onBookDate={() => openInquiry('Wedding Invitation Website')} />

      <main className="flex-1">
        <HeroSection onExploreGallery={handleJumpToCreation} />

        <OfferingsSection onSelectOffering={handleJumpToCreation} />

        <ECardTemplatesSection />

        <StudioShowcaseSection
          activeCategory={galleryCategory}
          onCategoryChange={setGalleryCategory}
          onCustomizeRequest={(pkg, note) => openInquiry(pkg, note)}
        />

        <PricingSection />

        <ProcessAndFaqSection
          onStartProject={() => openInquiry('Wedding Invitation Website')}
        />
      </main>

      <Footer onBookDate={() => openInquiry('Wedding Invitation Website')} />

      <InquiryModal
        isOpen={inquiryOpen}
        initialPackage={selectedPackage}
        initialNote={prefilledNote}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
