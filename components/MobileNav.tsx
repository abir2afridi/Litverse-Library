import React from 'react';
import { NAV_ITEMS } from '../constants';

interface MobileNavProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeId, onNavigate }) => {
  // Display only the main navigation items for the mobile bar
  const mobileItems = NAV_ITEMS.filter(item => item.type === 'main').slice(0, 5);

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-cream-light border-t-2 border-ink p-2 flex justify-around items-center z-50 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {mobileItems.map((item) => (
        <button 
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`p-2 rounded-lg transition-all duration-200 flex flex-col items-center gap-1 active:scale-95
            ${activeId === item.id ? 'text-accent-orange' : 'text-ink-light hover:text-ink'}
          `}
        >
          <item.icon size={20} strokeWidth={activeId === item.id ? 2.5 : 2} />
          <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </div>
  );
};