
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { IMAGES } from '../../constants';
import { ArrowRight, BarChart3 } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.hero} 
          alt="Global Container Port Operations" 
          className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
        />
        {/* Cinematic industrial overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-slate-950/20"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 pt-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center mb-6">
              <span className="w-12 h-[2px] bg-orange-600 mr-4"></span>
              <span className="text-orange-500 font-black uppercase tracking-[0.3em] text-xs">Global Industrial Operations</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.1] uppercase tracking-tighter mb-8 italic">
              Powering <br />
              <span className="text-orange-600">Global</span> Commerce
            </h1>
            
            <p className="text-lg md:text-xl text-slate-100 max-w-2xl mb-10 leading-relaxed font-semibold drop-shadow-lg">
              Precision-engineered supply chain solutions for modern industrial scale. We integrate sea, land, and air logistics to move the world.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="flex items-center gap-3 shadow-2xl shadow-orange-600/20">
                Request Operations Quote <ArrowRight size={18} />
              </Button>
              <Button variant="outline" size="lg" className="flex items-center gap-3 text-white border-white/50 backdrop-blur-sm hover:bg-white hover:text-slate-900 transition-all">
                <BarChart3 size={18} /> View Global Routes
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
          >
            {[
              { label: 'Real-time Tracking', value: '24/7 Ops' },
              { label: 'Network Points', value: '800+' },
              { label: 'Compliance Grade', value: 'Level A' },
              { label: 'Carbon Offset', value: 'Certified' }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="text-orange-500 font-black text-xl mb-1">{item.value}</div>
                <div className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="bg-slate-900/90 backdrop-blur-md p-6 border-l-4 border-orange-600 max-w-xs shadow-2xl border border-white/5">
          <p className="text-white text-sm font-bold uppercase italic mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span> Live Alert
          </p>
          <p className="text-slate-300 text-xs leading-relaxed uppercase font-medium">Axon vessel "Titan-IV" successfully docked at port of Rotterdam ahead of schedule.</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
