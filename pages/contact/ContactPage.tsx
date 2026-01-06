
import React, { useEffect } from 'react';
import SectionHeader from '../../components/shared/SectionHeader';
import Button from '../../components/ui/Button';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8 py-24">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2">
             <SectionHeader 
               badge="Support & Sales"
               title="Contact Operations"
               description="Get in touch with our global logistics experts for a comprehensive audit of your supply chain."
             />

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-12">
               <div>
                  <h4 className="text-orange-600 font-black uppercase tracking-widest text-xs mb-4">North America HQ</h4>
                  <div className="text-slate-900 font-bold mb-2">Houston Ops Center</div>
                  <p className="text-slate-600 text-sm mb-4">1200 Maritime Blvd, Suite 500<br />Houston, TX 77002, USA</p>
                  <p className="text-slate-900 font-bold text-sm underline">+1 (800) AXON-USA</p>
               </div>
               <div>
                  <h4 className="text-orange-600 font-black uppercase tracking-widest text-xs mb-4">European HQ</h4>
                  <div className="text-slate-900 font-bold mb-2">Rotterdam Gateway</div>
                  <p className="text-slate-600 text-sm mb-4">Port Road 14A, Building 3<br />3000 Rotterdam, NL</p>
                  <p className="text-slate-900 font-bold text-sm underline">+31 (0) 10 AXON-OPS</p>
               </div>
               <div>
                  <h4 className="text-orange-600 font-black uppercase tracking-widest text-xs mb-4">Asia Pacific HQ</h4>
                  <div className="text-slate-900 font-bold mb-2">Singapore Hub</div>
                  <p className="text-slate-600 text-sm mb-4">12 Marina View, Level 28<br />Singapore 018961</p>
                  <p className="text-slate-900 font-bold text-sm underline">+65 6500 AXON</p>
               </div>
               <div>
                  <h4 className="text-orange-600 font-black uppercase tracking-widest text-xs mb-4">Middle East HQ</h4>
                  <div className="text-slate-900 font-bold mb-2">Dubai Logistics City</div>
                  <p className="text-slate-600 text-sm mb-4">DLC Office Park, Block B<br />Dubai South, UAE</p>
                  <p className="text-slate-900 font-bold text-sm underline">+971 4 800 AXON</p>
               </div>
             </div>
          </div>

          <div className="lg:w-1/2 bg-white p-12 shadow-2xl border-b-[12px] border-orange-600">
             <h3 className="text-3xl font-black uppercase italic mb-8 italic">Request Industrial Quote</h3>
             <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">FULL NAME</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 focus:outline-none focus:border-orange-600 font-bold text-sm" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">COMPANY NAME</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 focus:outline-none focus:border-orange-600 font-bold text-sm" />
                   </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">EMAIL ADDRESS</label>
                      <input type="email" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 focus:outline-none focus:border-orange-600 font-bold text-sm" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">SERVICE TYPE</label>
                      <select className="w-full bg-slate-50 border border-slate-200 px-4 py-3 focus:outline-none focus:border-orange-600 font-bold text-sm uppercase">
                         <option>Ocean Freight</option>
                         <option>Air Freight</option>
                         <option>Road Transport</option>
                         <option>Full Supply Chain Audit</option>
                      </select>
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">OPERATIONAL DETAILS</label>
                   <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 px-4 py-3 focus:outline-none focus:border-orange-600 font-bold text-sm" placeholder="Tell us about your cargo, origin, and destination..."></textarea>
                </div>
                <Button className="w-full py-5 text-lg">Send Operations Inquiry</Button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
