
import React from 'react';

interface SidebarProps {
  activeSection: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, isOpen, onClose }) => {
  const navItems = [
    { id: 'summary', label: 'Executive Summary' },
    { id: 'core', label: 'Core Package' },
    { id: 'modules', label: 'Curriculum' },
    { id: 'masterclasses', label: 'Masterclasses' },
    { id: 'champions', label: 'Champions' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'after', label: 'Outcomes' },
    { id: 'logistics', label: 'Logistics' },
    { id: 'approach', label: 'Tool Agnostic' },
    { id: 'next-steps', label: 'Next Steps' },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-64 bg-brand-midnight border-r border-white/5 text-brand-cloud transform transition-transform duration-300 ease-in-out
    lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" 
          onClick={onClose}
        />
      )}
      
      <aside className={sidebarClasses}>
        <div className="p-8">
          <div className="mb-10">
            <h1 className="text-2xl font-black text-white tracking-tighter italic font-serif">PATHFINDR</h1>
            <p className="text-[10px] uppercase tracking-widest text-brand-teal font-bold font-sans">AI Accelerator</p>
          </div>
          
          <nav className="space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={onClose}
                className={`
                  block px-4 py-2.5 text-sm font-medium rounded-lg transition-all font-sans
                  ${activeSection === item.id 
                    ? 'bg-brand-teal text-white shadow-lg shadow-brand-teal/20' 
                    : 'text-brand-cloud/60 hover:bg-white/5 hover:text-white'}
                `}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
            <p className="text-[10px] uppercase font-bold text-brand-teal/60 mb-1 font-sans">Prepared for</p>
            <p className="text-sm font-bold text-white leading-tight font-serif">Malcolm Reason</p>
            <p className="text-xs text-brand-cloud/40 font-sans tracking-wide">ABC Universal AI</p>
          </div>
        </div>
      </aside>
    </>
  );
};
