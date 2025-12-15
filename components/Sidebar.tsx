import React from 'react';
import { Flame } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface SidebarProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onNavigate }) => {
  const mainNav = NAV_ITEMS.filter(item => item.type === 'main');
  const footerNav = NAV_ITEMS.filter(item => item.type === 'footer');

  return (
    <div className="hidden md:flex flex-col w-[80px] h-full border-r border-ink bg-cream-light py-6 items-center justify-between z-10 shrink-0">
      {/* Logo */}
      <div className="mb-8 cursor-pointer" onClick={() => onNavigate('home')}>
        <div className="w-10 h-10 rounded-full bg-accent-orange/10 flex items-center justify-center text-accent-orange">
          <Flame size={24} fill="currentColor" />
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 flex flex-col gap-6 w-full items-center">
        {mainNav.map((item) => (
          <button 
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`p-2 rounded-xl transition-all duration-200 group relative
              ${activeId === item.id ? 'text-accent-orange' : 'text-ink-light hover:text-ink'}
            `}
          >
            <item.icon size={22} strokeWidth={activeId === item.id ? 2.5 : 2} />
            {activeId === item.id && (
              <span className="absolute -left-[26px] top-1/2 -translate-y-1/2 w-1 h-6 bg-accent-orange rounded-r-md" />
            )}
            <span className="absolute left-14 bg-ink text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Footer Navigation */}
      <nav className="flex flex-col gap-6 w-full items-center">
        {footerNav.map((item) => (
          <button 
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`p-2 transition-colors group relative
               ${activeId === item.id ? 'text-accent-orange' : 'text-ink-light hover:text-ink'}
            `}
          >
            <item.icon size={22} strokeWidth={2} />
            <span className="absolute left-14 bg-ink text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};