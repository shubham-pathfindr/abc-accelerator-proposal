
import React, { useState, useEffect } from 'react';
import { ProposalContent } from './components/ProposalContent';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('summary');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-brand-midnight relative overflow-x-hidden font-sans">
      {/* Background Wandering Gradient */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Teal Blob */}
        <div className="absolute top-[-20%] left-[20%] w-[1000px] h-[1000px] bg-brand-teal rounded-full blur-[120px] mix-blend-screen animate-wander-slow"></div>
        
        {/* Violet Blob */}
        <div className="absolute top-[10%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-brand-violet rounded-full blur-[100px] mix-blend-screen animate-wander-medium"></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        <Sidebar 
          activeSection={activeSection} 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />
        
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <MobileHeader onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
          <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12 lg:py-20">
            <ProposalContent />
          </div>
          
          <footer className="bg-brand-midnight/80 backdrop-blur-md border-t border-white/5 py-12 px-6 lg:ml-0">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <p className="text-white font-serif text-2xl mb-2 italic tracking-tighter">Pathfindr</p>
                <p className="text-sm text-brand-cloud/60">ABC AI Accelerator Proposal</p>
              </div>
              <div className="text-center md:text-right text-sm text-brand-cloud/40">
                <p>© 2026 Pathfindr AI Solutions</p>
                <p>Prepared for ABC - February 2026</p>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;