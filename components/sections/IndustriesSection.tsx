
import React from 'react';
import SectionHeader from '../shared/SectionHeader';

const IndustriesSection: React.FC = () => {
  const industries = [
    { title: 'Manufacturing', desc: 'Raw material procurement and specialized freight.', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800' },
    { title: 'Automotive', desc: 'Just-in-time delivery for complex assembly lines.', img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800' },
    { title: 'E-commerce', desc: 'Scalable warehousing and last-mile distribution.', img: 'https://tse4.mm.bing.net/th/id/OIP.6rMLJw5m3lWY4fdwBDxv-QHaEk?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { title: 'Retail', desc: 'Global replenishment strategies for global brands.', img: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeader 
          light
          badge="Specialization"
          title="Vertical Expertise"
          description="Tailored industrial logistics solutions for specific industry challenges."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                   <div className="bg-orange-600 h-1 w-full mb-4"></div>
                </div>
              </div>
              <h4 className="text-xl font-black text-white uppercase italic mb-2 tracking-tighter">{item.title}</h4>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
