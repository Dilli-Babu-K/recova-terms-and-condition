
import React from 'react';
import { TERMS_DATA } from '../constants';

interface SidebarProps {
  activeSection: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection }) => {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Contents</h3>
      <ul className="space-y-1">
        {TERMS_DATA.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm border-l-4 border-indigo-600'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.title.split('. ')[1]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
