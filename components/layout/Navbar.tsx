
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { NAVIGATION } from '../../constants';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm py-3 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-orange-600 flex items-center justify-center font-black text-xl italic text-white">AX</div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase italic">AXON <span className="text-orange-600">GLOBAL</span></span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <Link 
                key={item.path} 
                to={item.path}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  location.pathname === item.path ? 'text-orange-500' : 'text-white hover:text-orange-500'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-slate-400 mr-4">
              <Phone size={16} className="text-orange-500 mr-2" />
              <span className="text-xs font-bold uppercase tracking-wider">+1 (800) AXON-OPS</span>
            </div>
            <Button size="sm">Get a Quote</Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 absolute w-full top-full left-0 border-t border-slate-800 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 space-y-4">
            {NAVIGATION.map((item) => (
              <Link 
                key={item.path} 
                to={item.path}
                className="text-lg font-bold uppercase tracking-widest text-white py-2 border-b border-slate-800"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button className="w-full mt-4">Get a Quote</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
