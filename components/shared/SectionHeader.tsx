
import React from 'react';
import Badge from '../ui/Badge';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  badge, 
  title, 
  description, 
  light = false,
  centered = false 
}) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}>
      {badge && <Badge className="mb-4">{badge}</Badge>}
      <h2 className={`text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
