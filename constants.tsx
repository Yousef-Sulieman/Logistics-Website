
import { Ship, Truck, Plane, Warehouse, Globe, Shield, Zap, Activity } from 'lucide-react';
import React from 'react';

export const COLORS = {
  primary: '#0f172a', // Navy
  secondary: '#334155', // Steel Gray
  accent: '#f97316', // High-visibility Orange
  white: '#ffffff',
};

export const IMAGES = {
  // NEW HERO: Massive industrial container terminal - unmistakable logistics identity
  hero: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000',
  port: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000',
  trucks: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=2000',
  warehouse: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000',
  airCargo: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=2000',
  shippingContainer: 'https://images.unsplash.com/photo-1590219602409-96860d5b1285?auto=format&fit=crop&q=80&w=2000',
  globalNetwork: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=2000',
};

export const NAVIGATION = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Routes', path: '/routes' },
  { label: 'Industries', path: '/industries' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES = [
  {
    title: 'Ocean Freight',
    description: 'Full container loads (FCL) and less than container loads (LCL) across all major global ports.',
    icon: <Ship size={24} />,
    image: IMAGES.port
  },
  {
    title: 'Air Cargo',
    description: 'Time-sensitive global logistics with priority handling and door-to-door delivery speed.',
    icon: <Plane size={24} />,
    image: IMAGES.airCargo
  },
  {
    title: 'Road Transport',
    description: 'Continental trucking fleet equipped with real-time GPS tracking and cold chain capabilities.',
    icon: <Truck size={24} />,
    image: IMAGES.trucks
  },
  {
    title: 'Warehousing',
    description: 'Strategic distribution centers with advanced WMS for optimized inventory management.',
    icon: <Warehouse size={24} />,
    image: IMAGES.warehouse
  }
];

export const STATS = [
  { value: '450', label: 'Active Vessels', suffix: '+' },
  { value: '120', label: 'Countries Covered', suffix: '' },
  { value: '15M', label: 'TEUs Per Year', suffix: '' },
  { value: '2500', label: 'Expert Staff', suffix: '+' }
];
