
import React, { useEffect } from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import { IMAGES } from '../../constants';
import StatsSection from '../../components/sections/StatsSection';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24">
       <div className="relative h-[400px] flex items-center bg-slate-900">
        <img src={IMAGES.port} alt="About" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader 
            light
            badge="Our Identity"
            title="The Global Standard"
            description="Forged in industrial shipping, refined by technology. This is Axon."
          />
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-black uppercase italic mb-8 italic">Our Legacy of <span className="text-orange-600">Scale</span></h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Founded in 1982, AXON GLOBAL started as a regional maritime freight forwarder. Over four decades, we have evolved into a technology-driven logistics powerhouse, managing one of the world's most efficient supply chain networks.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                Today, we operate a diverse fleet of vessels, aircraft, and land transport vehicles, all synchronized through our proprietary AX-ON tracking OS. We move more than 15 million TEUs annually, connecting the world's largest economies.
              </p>
              
              <div className="bg-slate-900 p-10 text-white border-l-8 border-orange-600">
                <h4 className="font-black uppercase tracking-[0.2em] mb-4 text-orange-500">Our Mission</h4>
                <p className="text-xl font-bold uppercase italic italic">To build the most reliable, efficient, and transparent logistics platform on earth.</p>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
               <img src={IMAGES.shippingContainer} className="w-full h-80 object-cover" alt="Scale" />
               <img src={IMAGES.trucks} className="w-full h-80 object-cover mt-8" alt="Scale" />
               <img src={IMAGES.warehouse} className="w-full h-80 object-cover -mt-8" alt="Scale" />
               <img src={IMAGES.hero} className="w-full h-80 object-cover" alt="Scale" />
            </div>
          </div>
        </div>
      </section>

      <StatsSection />
    </div>
  );
};

export default AboutPage;
