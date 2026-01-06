
import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../../constants';

const StatsSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {STATS.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl md:text-7xl font-black text-white mb-2 italic">
                {stat.value}{stat.suffix}
              </div>
              <div className="w-12 h-1 bg-orange-600 mx-auto mb-4"></div>
              <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
