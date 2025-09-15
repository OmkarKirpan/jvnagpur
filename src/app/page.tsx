import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import GallerySection from '@/components/sections/gallery';
import PricingSection from '@/components/sections/pricing';
import AvailabilitySection from '@/components/sections/availability';
import FaqSection from '@/components/sections/faq';
import LocationSection from '@/components/sections/location';
import WhatsAppWidget from '@/components/whatsapp-widget';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <PricingSection />
        <AvailabilitySection />
        <FaqSection />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppWidget phoneNumber="+918048766684" message="Hello! I'm interested in booking your venue." />
    </div>
  );
}
