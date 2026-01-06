
import React from 'react';
import SectionHeader from '../shared/SectionHeader';
import { IMAGES } from '../../constants';
import { MapPin, Globe, Box } from 'lucide-react';

const MapSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2">
            <SectionHeader 
              light
              badge="Global Network"
              title="Global Footprint, Local Execution"
              description="With strategic hubs in 6 continents, our reach ensures your cargo arrives on time, every time. Our network spans over 1,200 shipping routes globally."
            />

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-slate-800 flex items-center justify-center border border-slate-700">
                  <MapPin className="text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-2">Regional Hubs</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Major distribution centers in Singapore, Rotterdam, Dubai, and Panama City.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-slate-800 flex items-center justify-center border border-slate-700">
                  <Globe className="text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-2">Seamless Transfers</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Intermodal connectivity allowing for rapid transfer between sea, rail, and road.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-slate-800 flex items-center justify-center border border-slate-700">
                  <Box className="text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-2">Inventory Precision</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Live inventory tracking across our entire global warehouse network.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
            <div className="relative group">
              <img 
                src={IMAGES.globalNetwork} 
                alt="Global routes map" 
                className="w-full h-auto grayscale opacity-50 border border-slate-800"
              />
              <div className="absolute inset-0 bg-orange-600/5 mix-blend-color"></div>
              
              {/* Fake Route Points */}
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-orange-600 rounded-full animate-ping"></div>
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-orange-600 rounded-full animate-ping"></div>
              <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-orange-600 rounded-full animate-ping"></div>
              
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-orange-600 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-orange-600 rounded-full"></div>
              <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-orange-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
