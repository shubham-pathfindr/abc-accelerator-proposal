
import React from 'react';

interface MobileHeaderProps {
  onToggle: () => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ onToggle }) => {
  return (
    <header className="sticky top-0 z-30 lg:hidden bg-brand-midnight/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex justify-between items-center">
      <div className="font-serif font-black text-xl tracking-tighter italic text-white">PATHFINDR</div>
      <button 
        onClick={onToggle}
        className="p-2 bg-white/5 rounded-lg text-brand-cloud/80 hover:bg-white/10 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
    </header>
  );
};
