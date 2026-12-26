import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApproachSection } from './components/ApproachSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FounderSection } from './components/FounderSection';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { VisionSection } from './components/VisionSection';
import { WhyVanswamiSection } from './components/WhyVanswamiSection';
import { INQUIRY_SERVICE_OPTIONS } from './data/services';

function isHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized === '' || normalized === '/' || normalized === '/index.html';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [selectedService, setSelectedService] = useState<string>(
    INQUIRY_SERVICE_OPTIONS[0]
  );
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleServiceInquiry = (inquiryValue: string) => {
    const matched = INQUIRY_SERVICE_OPTIONS.find((option) =>
      option.toLowerCase().includes(inquiryValue.toLowerCase()) ||
      inquiryValue.toLowerCase().includes(option.toLowerCase())
    );
    setSelectedService(matched || INQUIRY_SERVICE_OPTIONS[INQUIRY_SERVICE_OPTIONS.length - 1]);
    scrollToId('contact');
  };

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isHomePath(pathname)) {
    return <NotFoundPage onGoHome={handleGoHome} />;
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#202938]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#4169E1] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection
          onStartProject={() => scrollToId('contact')}
          onExploreServices={() => scrollToId('services')}
        />
        <AboutSection />
        <ServicesSection onSelectServiceInquiry={handleServiceInquiry} />
        <ApproachSection />
        <WhyVanswamiSection />
        <TechStackSection />
        <PortfolioSection onDiscussSimilar={handleServiceInquiry} />
        <VisionSection />
        <FounderSection />
        <FinalCtaSection
          onStartProject={() => scrollToId('contact')}
          onContactUs={() => scrollToId('contact')}
        />
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onSelectService={handleServiceInquiry}
      />

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
