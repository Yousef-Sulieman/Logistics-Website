
import React from 'react';
import SectionHeader from '../shared/SectionHeader';
import { Shield, Zap, Target, Cpu } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    { icon: <Zap />, title: 'High Velocity', desc: 'Optimized transit times through direct route engineering.' },
    { icon: <Shield />, title: 'Absolute Compliance', desc: 'Full adherence to international maritime and trade laws.' },
    { icon: <Cpu />, title: 'AI-Driven Logistics', desc: 'Predictive analytics to mitigate supply chain disruptions.' },
    { icon: <Target />, title: 'Precision Tracking', desc: 'Sub-meter cargo tracking accuracy throughout transit.' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
             <SectionHeader 
                badge="The Axon Advantage"
                title="Engineering Better Chains"
                description="We don't just move boxes. We engineer efficiency into the core of your operations."
             />
          </div>
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {reasons.map((item, idx) => (
              <div key={idx} className="p-8 bg-slate-50 border-l-4 border-orange-600 hover:bg-slate-100 transition-colors">
                <div className="text-orange-600 mb-6">{item.icon}</div>
                <h4 className="text-lg font-black uppercase tracking-tight mb-4 italic">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
