
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../shared/SectionHeader';
import { SERVICES } from '../../constants';
import { ArrowRight } from 'lucide-react';

const ServicesSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeader 
          badge="Operational Scope"
          title="Integrated Logistics Solutions"
          description="End-to-end supply chain services designed for global efficiency and reliability."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[500px] overflow-hidden bg-slate-900 border-r border-slate-800 last:border-r-0"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="w-12 h-12 bg-orange-600 flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-orange-600 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 italic italic">
                  {service.title}
                </h3>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.description}
                </p>
                <button className="flex items-center gap-2 text-orange-500 font-bold uppercase tracking-widest text-xs">
                  Learn More <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
