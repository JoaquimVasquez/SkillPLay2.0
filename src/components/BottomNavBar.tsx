import React from 'react';
import { Home, Compass, ChartNoAxesCombined } from 'lucide-react';
import { ActiveScreen } from '../types';
import { playTapSound } from '../lib/soundFx';

interface BottomNavBarProps {
  currentScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
}

export default function BottomNavBar({
  currentScreen,
  onNavigate,
}: BottomNavBarProps) {
  const tabs = [
    {
      id: 'student_home' as ActiveScreen,
      label: 'Início',
      icon: Home,
      isActive: currentScreen === 'student_home',
    },
    {
      id: 'explore_vocab' as ActiveScreen,
      label: 'Explorar',
      icon: Compass,
      isActive: currentScreen === 'explore_vocab',
    },
    {
      id: 'student_progress' as ActiveScreen,
      label: 'Progresso',
      icon: ChartNoAxesCombined,
      isActive: currentScreen === 'student_progress',
    },
  ];

  const handleTabClick = (tabId: ActiveScreen) => {
    playTapSound();
    onNavigate(tabId);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none px-4 pb-3">
      <div className="w-full max-w-md liquid-glass-nav rounded-[22px] px-2 py-2 flex items-center justify-around pointer-events-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all cursor-pointer active:scale-90 ${
                tab.isActive
                  ? 'text-[#5B5BD6] font-extrabold'
                  : 'text-slate-400 hover:text-slate-600 font-bold'
              }`}
            >
              <div
                className={`w-9 h-7 rounded-lg flex items-center justify-center transition-all ${
                  tab.isActive
                    ? 'bg-[#ECECFA] text-[#5B5BD6]'
                    : 'bg-transparent text-slate-400'
                }`}
              >
                <Icon className={`w-[19px] h-[19px] ${tab.isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
              </div>
              <span className="text-[10px] tracking-tight leading-none">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
