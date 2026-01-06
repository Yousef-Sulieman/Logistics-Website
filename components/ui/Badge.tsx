
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, className = '' }) => {
  return (
    <span className={`inline-block bg-orange-600/10 text-orange-500 text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-orange-600/30 ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
