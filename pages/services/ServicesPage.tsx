
import React, { useEffect } from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import { SERVICES, IMAGES } from '../../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';

const ServicesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24">
      {/* Banner */}
      <div className="relative h-[400px] flex items-center bg-slate-900">
        <img src={IMAGES.shippingContainer} alt="Services" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <SectionHeader 
            light
            badge="Solutions Portfolio"
            title="Operational Excellence"
            description="Integrated logistics services built on speed, security, and global scale."
          />
        </div>
      </div>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="space-y-32">
            {SERVICES.map((service, idx) => (
              <div key={idx} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className="w-16 h-16 bg-orange-600 flex items-center justify-center text-white mb-8">
                    {service.icon}
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 uppercase italic mb-6 tracking-tight">{service.title}</h2>
                  <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                    {service.description} Our {service.title.toLowerCase()} operations are backed by decades of industrial experience and a global network of specialized partners.
                  </p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {['Priority Handling', 'Customs Clearance', 'End-to-end Tracking', 'Insurance Coverage'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-slate-700">
                        <CheckCircle2 size={18} className="text-orange-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <Button className="flex items-center gap-2">
                    Operational Details <ArrowRight size={18} />
                  </Button>
                </div>
                <div className="lg:w-1/2">
                  <div className="relative">
                    <img src={service.image} alt={service.title} className="w-full h-[500px] object-cover border-l-[12px] border-orange-600" />
                    <div className="absolute -bottom-6 -right-6 bg-slate-900 p-8 text-white hidden md:block">
                      <div className="text-orange-500 font-black text-4xl mb-1 uppercase">99.8%</div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">On-Time Accuracy</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
           <h2 className="text-3xl font-black uppercase italic mb-8">"Axon Global has transformed our distribution speed. Their industrial scale allowed us to expand into 4 new continents in 18 months."</h2>
           <p className="text-orange-600 font-bold uppercase tracking-widest text-sm">— Director of Operations, Global Automotive Group</p>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
