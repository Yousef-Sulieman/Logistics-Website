
import React, { useEffect } from 'react';
import HeroSection from '../../components/sections/HeroSection';
import StatsSection from '../../components/sections/StatsSection';
import ServicesSection from '../../components/sections/ServicesSection';
import MapSection from '../../components/sections/MapSection';
import RoutesSection from '../../components/sections/RoutesSection';
import IndustriesSection from '../../components/sections/IndustriesSection';
import WhyChooseUs from '../../components/sections/WhyChooseUs';
import CTASection from '../../components/sections/CTASection';

const HomePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white overflow-hidden">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <MapSection />
      <RoutesSection />
      <IndustriesSection />
      <WhyChooseUs />
      <CTASection />
    </div>
  );
};

export default HomePage;
