import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import CapabilityStatementSection from './components/CapabilityStatementSection';
import CapabilityModal from './components/CapabilityModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedPractice, setSelectedPractice] = useState('General Consultation');
  const [selectedSector, setSelectedSector] = useState('');
  const [capabilityModalOpen, setCapabilityModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultWithPractice = (practiceTitle: string) => {
    setSelectedPractice(practiceTitle);
    scrollToSection('contact');
  };

  const handleConsultWithSector = (sectorName: string) => {
    setSelectedSector(sectorName);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onRequestConsultation={() => handleConsultWithPractice('General Consultation')} />

      <main id="main-content">
        <HeroSlider
          onSelectServiceAndConsult={handleConsultWithPractice}
          onJumpToCapabilities={() => scrollToSection('capabilities')}
        />

        <AboutSection onSelectAudienceConsult={handleConsultWithSector} />

        <ServicesSection onSelectService={handleConsultWithPractice} />

        <CapabilityStatementSection onOpenPreview={() => setCapabilityModalOpen(true)} />

        <ContactSection
          preselectedPractice={selectedPractice}
          preselectedSector={selectedSector}
        />
      </main>

      <Footer />

      <CapabilityModal
        isOpen={capabilityModalOpen}
        onClose={() => setCapabilityModalOpen(false)}
      />
    </div>
  );
}
