
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-orange-600 flex items-center justify-center font-black text-lg italic text-white">AX</div>
              <span className="text-xl font-black tracking-tighter text-white uppercase italic">AXON <span className="text-orange-600">GLOBAL</span></span>
            </div>
            <p className="mb-8 leading-relaxed">
              Industrial-grade logistics and supply chain solutions for the modern world. Powered by technology, driven by global connectivity.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-8 border-l-2 border-orange-600 pl-4">Our Services</h4>
            <ul className="space-y-4 text-sm font-semibold uppercase tracking-wider">
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Ocean Freight</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Air Freight</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Road Transport</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Warehousing</Link></li>
              <li><Link to="/services" className="hover:text-orange-500 transition-colors">Customs Clearance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-8 border-l-2 border-orange-600 pl-4">Contact Info</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="text-orange-500 mr-4 mt-1 shrink-0" />
                <span>1200 Maritime Blvd, Suite 500<br />Houston, TX 77002, USA</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-orange-500 mr-4 shrink-0" />
                <span>+1 (800) AXON-OPS</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-orange-500 mr-4 shrink-0" />
                <span>operations@axon-global.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-8 border-l-2 border-orange-600 pl-4">Newsletter</h4>
            <p className="text-sm mb-6 uppercase tracking-wider font-bold">Stay updated on global supply chain news.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-slate-900 border border-slate-800 px-4 py-3 w-full focus:outline-none focus:border-orange-600 text-xs font-bold"
              />
              <button className="bg-orange-600 text-white px-4 py-3 hover:bg-orange-700 transition-colors">
                GO
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>© 2024 AXON GLOBAL LOGISTICS. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-orange-500">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500">Terms of Service</a>
            <a href="#" className="hover:text-orange-500">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
