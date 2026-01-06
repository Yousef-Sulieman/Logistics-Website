
import React from 'react';
import SectionHeader from '../shared/SectionHeader';
import { Ship, Plane, Truck } from 'lucide-react';

const RoutesSection: React.FC = () => {
  const routes = [
    { mode: 'Ocean', from: 'Shanghai, CN', to: 'Los Angeles, US', time: '18 Days', status: 'Optimal' },
    { mode: 'Air', from: 'Frankfurt, DE', to: 'Singapore, SG', time: '14 Hours', status: 'Express' },
    { mode: 'Road', from: 'Warsaw, PL', to: 'Madrid, ES', time: '48 Hours', status: 'Active' },
    { mode: 'Ocean', from: 'Santos, BR', to: 'Rotterdam, NL', time: '22 Days', status: 'Optimal' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeader 
          centered
          badge="Live Routes"
          title="Supply Chain Visibility"
          description="Track the arterial routes of global trade. We manage the high-frequency lanes that keep the world economy moving."
        />

        <div className="bg-slate-900 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800">
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Transport Mode</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Origin</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Destination</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Transit Time</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Priority</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((route, idx) => (
                  <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="px-8 py-6 flex items-center">
                      <div className="w-10 h-10 bg-slate-800 flex items-center justify-center text-orange-500 mr-4">
                        {route.mode === 'Ocean' ? <Ship size={18} /> : route.mode === 'Air' ? <Plane size={18} /> : <Truck size={18} />}
                      </div>
                      <span className="text-white font-bold uppercase tracking-wider">{route.mode}</span>
                    </td>
                    <td className="px-8 py-6 text-slate-300 font-medium">{route.from}</td>
                    <td className="px-8 py-6 text-slate-300 font-medium">{route.to}</td>
                    <td className="px-8 py-6 text-white font-black italic">{route.time}</td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 bg-orange-600/10 border border-orange-600/30 text-orange-500 text-[10px] font-black uppercase tracking-widest">
                        {route.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoutesSection;
