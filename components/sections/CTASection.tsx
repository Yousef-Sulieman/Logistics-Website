
import React from 'react';
import Button from '../ui/Button';
import { IMAGES } from '../../constants';

const CTASection: React.FC = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.warehouse} 
          alt="Logistics warehouse" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/90"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-8 leading-tight">
            Optimize Your Global <span className="text-orange-600">Operations</span> Today
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-medium">
            Contact our logistics engineering team for a comprehensive audit of your current supply chain routes and costs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button size="lg" className="px-12">Get a Custom Quote</Button>
            <Button variant="outline" size="lg" className="text-white border-white px-12">Speak to an Expert</Button>
          </div>
          
          <div className="mt-16 pt-10 border-t border-slate-800 flex flex-wrap justify-center gap-12 opacity-50 grayscale">
            {['ISO 9001', 'IATA Certified', 'AEO Status', 'TAPA Compliant'].map((cert, idx) => (
              <span key={idx} className="text-xs font-black text-white uppercase tracking-[0.3em]">{cert}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
