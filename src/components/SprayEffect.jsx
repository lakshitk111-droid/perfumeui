import React from 'react';
import { Sparkles } from 'lucide-react';

const SprayEffect = () => {
  return (
    <div className="absolute top-4 right-4 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
      {/* Icon */}
      <div className="relative text-gold drop-shadow-[0_0_5px_rgba(212,175,55,0.8)] scale-0 group-hover:scale-100 transition-transform duration-700 delay-100 ease-out">
        <Sparkles size={24} />
        
        {/* Mist Particles */}
        <div className="absolute top-1/2 right-1/2 origin-bottom-right">
          <div className="spray-mist absolute w-6 h-6 bg-white/40 rounded-full blur-md" />
          <div className="spray-mist spray-mist-delay-1 absolute w-8 h-8 bg-gold/30 rounded-full blur-lg" />
          <div className="spray-mist spray-mist-delay-2 absolute w-10 h-10 bg-white/20 rounded-full blur-xl" />
        </div>
      </div>
    </div>
  );
};

export default SprayEffect;
