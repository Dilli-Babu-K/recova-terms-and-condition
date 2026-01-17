
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center cursor-pointer">
          <span className="text-xl font-bold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors">
            RECOVA
          </span>
        </div>
        
        <nav className="flex items-center">
          <a 
            href="https://dilli-babu-k.github.io/recova-privacy/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Privacy Policy
          </a>
        </nav>
      </div>
    </header>
  );
};
