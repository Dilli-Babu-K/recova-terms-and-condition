
import React from 'react';

interface TermsSectionProps {
  id: string;
  title: string;
  content: React.ReactNode;
  important?: boolean;
}

export const TermsSection: React.FC<TermsSectionProps> = ({ id, title, content, important }) => {
  return (
    <section id={id} className={`scroll-mt-28 transition-all duration-300 ${important ? 'group' : ''}`}>
      <div className={`p-8 rounded-2xl transition-all duration-500 ${
        important 
          ? 'bg-red-50/50 border border-red-100 shadow-sm ring-4 ring-red-50/20' 
          : 'bg-white border border-slate-100 shadow-sm hover:shadow-md'
      }`}>
        <div className="flex items-center gap-3 mb-6">
          <h2 className={`text-2xl font-bold ${important ? 'text-red-900' : 'text-slate-900'}`}>
            {title}
          </h2>
          {important && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white uppercase tracking-wider animate-pulse">
              Important
            </span>
          )}
        </div>
        <div className={`prose prose-slate max-w-none text-lg leading-relaxed ${
          important ? 'text-red-800' : 'text-slate-600'
        }`}>
          {content}
        </div>
      </div>
    </section>
  );
};
