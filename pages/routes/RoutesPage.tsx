
import React, { useEffect } from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import RoutesSection from '../../components/sections/RoutesSection';
import MapSection from '../../components/sections/MapSection';
import { IMAGES } from '../../constants';

const RoutesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24">
       <div className="relative h-[400px] flex items-center bg-slate-900">
        <img src={IMAGES.globalNetwork} alt="Routes" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader 
            light
            badge="Global Arteries"
            title="Shipping Routes & Hubs"
            description="Dynamic visualization of our most active global logistics corridors."
          />
        </div>
      </div>

      <RoutesSection />
      
      <div className="bg-slate-50 py-24">
        <div className="container mx-auto px-4 md:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="bg-white p-10 border-t-4 border-orange-600">
               <h3 className="text-2xl font-black uppercase italic mb-4 italic">Trans-Pacific</h3>
               <p className="text-slate-600 text-sm leading-relaxed mb-6">Daily sailings from Shanghai, Ningbo, and Shenzhen to US West Coast ports. Express service available.</p>
               <div className="text-orange-600 font-bold uppercase tracking-tighter text-xs">Primary Hubs: LA, Long Beach, Oakland</div>
             </div>
             <div className="bg-white p-10 border-t-4 border-orange-600">
               <h3 className="text-2xl font-black uppercase italic mb-4 italic">Asia-Europe</h3>
               <p className="text-slate-600 text-sm leading-relaxed mb-6">Ultra-large vessel deployments connecting the manufacturing hubs of Asia to Europe's main ports.</p>
               <div className="text-orange-600 font-bold uppercase tracking-tighter text-xs">Primary Hubs: Rotterdam, Hamburg, Felixstowe</div>
             </div>
             <div className="bg-white p-10 border-t-4 border-orange-600">
               <h3 className="text-2xl font-black uppercase italic mb-4 italic">Trans-Atlantic</h3>
               <p className="text-slate-600 text-sm leading-relaxed mb-6">High-frequency service between the European Union and the East Coast of North America.</p>
               <div className="text-orange-600 font-bold uppercase tracking-tighter text-xs">Primary Hubs: NY/NJ, Savannah, Antwerp</div>
             </div>
           </div>
        </div>
      </div>

      <MapSection />
    </div>
  );
};

export default RoutesPage;
