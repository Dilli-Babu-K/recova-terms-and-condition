
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TermsSection } from './components/TermsSection';
import { TERMS_DATA } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>(TERMS_DATA[0].id);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of TERMS_DATA) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="lg:flex lg:gap-16">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-28">
              <Sidebar activeSection={activeSection} />
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-grow max-w-3xl">
            <header className="mb-12">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Terms & Conditions
              </h1>
              <div className="flex items-center gap-3 text-slate-500 font-medium">
                <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm">
                  RECOVA
                </span>
                <span className="text-slate-300">|</span>
                <span>Last updated: 17 January 2026</span>
              </div>
              <p className="mt-8 text-lg text-slate-600 leading-relaxed">
                By accessing or using Recova, you agree to these Terms & Conditions. 
                If you do not agree, please do not use the app.
              </p>
            </header>

            <div className="space-y-16">
              {TERMS_DATA.map((section) => (
                <TermsSection 
                  key={section.id} 
                  id={section.id} 
                  title={section.title} 
                  content={section.content}
                  important={section.important}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Recova App. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs mt-2">
            Providing recovery and readiness insights for your peak performance.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
