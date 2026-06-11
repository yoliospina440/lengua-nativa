import React from 'react';
import { Home, BookOpen, MessageSquare, Award } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function BottomNav({ currentTab, setCurrentTab }: BottomNavProps) {
  const navItems = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'saberes', label: 'Saberes', icon: BookOpen },
    { id: 'bot', label: 'Inamku-Bot', icon: MessageSquare },
    { id: 'progreso', label: 'Progreso', icon: Award },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center pt-2 pb-5 px-4 bg-surface-container border-t border-surface-container-high rounded-t-2xl shadow-lg transition-all">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id)}
            id={`nav-item-${item.id}`}
            className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-full transition-all duration-300 active:scale-90 ${
              isActive
                ? 'bg-secondary-container text-on-secondary-container font-semibold px-5 scale-105'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <IconComponent className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
            <span className="font-mono text-[10px] uppercase tracking-wider mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
