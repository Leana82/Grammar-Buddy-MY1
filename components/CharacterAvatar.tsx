
import React from 'react';

interface Props {
  color: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CharacterAvatar: React.FC<Props> = ({ color, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-24 h-24'
  };

  return (
    <div className={`${sizeClasses[size]} relative flex-shrink-0`}>
      {/* Body */}
      <div className={`w-full h-full ${color} rounded-2xl relative border-2 border-black/20 shadow-lg overflow-hidden`}>
        {/* Shine */}
        <div className="absolute top-1 left-2 w-1/3 h-1/4 bg-white/30 rounded-full"></div>
        
        {/* Visor */}
        <div className="absolute top-[20%] left-[15%] w-[70%] h-[35%] bg-slate-200 rounded-full border border-black/10 overflow-hidden">
          {/* Visor Reflection */}
          <div className="absolute top-1 left-2 w-[60%] h-[40%] bg-white/60 rounded-full"></div>
          <div className="absolute bottom-1 right-2 w-[30%] h-[20%] bg-white/20 rounded-full"></div>
        </div>
        
        {/* Legs Split (Visual Hack) */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[2px] h-[15%] bg-black/10"></div>
      </div>
      
      {/* Backpack (Oxygen Tank) */}
      <div className={`absolute -left-1 top-[20%] w-[15%] h-[50%] ${color} rounded-l-lg border-y-2 border-l-2 border-black/20 z-[-1]`}></div>
    </div>
  );
};
