
import React, { useEffect } from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import IndustriesSection from '../../components/sections/IndustriesSection';
import { IMAGES } from '../../constants';

const IndustriesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24">
       <div className="relative h-[400px] flex items-center bg-slate-900">
        <img src={IMAGES.warehouse} alt="Industries" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader 
            light
            badge="Expertise Verticals"
            title="Industry Specific Solutions"
            description="Specialized logistical architectures for diverse industrial sectors."
          />
        </div>
      </div>

      <IndustriesSection />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-3xl font-black uppercase italic mb-8 border-l-8 border-orange-600 pl-6">Industrial Manufacturing</h2>
                 <p className="text-slate-600 leading-relaxed mb-6">
                   Axon handles heavy machinery, raw components, and oversized industrial freight with specialized equipment and project cargo experts.
                 </p>
                 <ul className="space-y-3">
                   {['Project Cargo Handling', 'Heavy Lift Capabilities', 'Site-to-Site Delivery', 'Compliance Management'].map((item, i) => (
                     <li key={i} className="font-bold uppercase text-xs tracking-widest text-slate-800">• {item}</li>
                   ))}
                 </ul>
              </div>
              <div>
                 <h2 className="text-3xl font-black uppercase italic mb-8 border-l-8 border-orange-600 pl-6">Energy & Infrastructure</h2>
                 <p className="text-slate-600 leading-relaxed mb-6">
                   Moving the components of power. From wind turbine blades to solar panel arrays, we manage the infrastructure logistics of the future.
                 </p>
                 <ul className="space-y-3">
                   {['Renewable Energy Logistics', 'Oil & Gas Support', 'Grid Infrastructure', 'Remote Site Access'].map((item, i) => (
                     <li key={i} className="font-bold uppercase text-xs tracking-widest text-slate-800">• {item}</li>
                   ))}
                 </ul>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesPage;
