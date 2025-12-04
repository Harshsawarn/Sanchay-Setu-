import React from 'react';
import { Home, Target, Shield, BookOpen } from 'lucide-react';
import { getTranslation } from '../translations';
import { Language } from '../types';

interface Props {
  activeTab: 'home' | 'goals' | 'score' | 'learn';
  onTabChange: (tab: 'home' | 'goals' | 'score' | 'learn') => void;
  lang: Language;
}

const BottomNav: React.FC<Props> = ({ activeTab, onTabChange, lang }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'home' },
    { id: 'goals', icon: Target, label: 'goals' },
    { id: 'score', icon: Shield, label: 'score' },
    { id: 'learn', icon: BookOpen, label: 'learn' },
  ] as const;

  return (
    <div className="absolute bottom-6 left-6 right-6 z-40">
      <div className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl shadow-gray-200 rounded-3xl px-6 py-4 flex justify-between items-center">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-sanchay-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <div className={`absolute -top-10 bg-sanchay-600 w-1 h-1 rounded-full transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>
              <Icon size={isActive ? 26 : 24} strokeWidth={isActive ? 2.5 : 2} fill={isActive ? "currentColor" : "none"} className={isActive ? "text-sanchay-600" : ""} />
              <span className={`text-[10px] font-bold transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 hidden'}`}>
                {getTranslation(lang, tab.label as any)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;