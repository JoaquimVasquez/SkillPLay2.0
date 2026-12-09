import React from 'react';
import {
  Lock,
  ArrowRight,
  Flame,
  Star,
  Check,
  School,
  Languages,
  Users2,
  Compass,
  BookOpen,
} from 'lucide-react';
import { ChildProfile, ChildChoiceLog } from '../types';
import { playTapSound } from '../lib/soundFx';
import { STORIES } from '../data/mockData';

interface StudentHomeViewProps {
  profile: ChildProfile;
  choiceLogs: ChildChoiceLog[];
  onOpenParentGate: () => void;
  onSelectStory: (storyId: string) => void;
  onOpenExploreVocab: (filter?: string) => void;
}

export default function StudentHomeView({
  profile,
  choiceLogs,
  onOpenParentGate,
  onSelectStory,
  onOpenExploreVocab,
}: StudentHomeViewProps) {

  // Dynamic week days based on real streak
  const streak = Math.max(1, profile.streakDays || 1);
  const weekDays = [
    { day: 'Seg', completed: streak >= 1 },
    { day: 'Ter', completed: streak >= 2 },
    { day: 'Qua', completed: streak >= 3 },
    { day: 'Qui', completed: streak >= 4 },
    { day: 'Sex', completed: streak >= 5 },
    { day: 'Sáb', completed: streak >= 6 },
    { day: 'Dom', completed: streak >= 7 },
  ];

  const nextStory = STORIES.find((story) => !profile.completedStoryIds?.includes(story.id)) || STORIES[0];

  const handleCategoryClick = (categoryAction: () => void) => {
    playTapSound();
    categoryAction();
  };

  const avatars: Record<string, string> = {
    capivara: '🦫',
    raposa: '🦊',
    panda: '🐼',
    coelho: '🐰',
    leao: '🦁',
    coruja: '🦉',
  };
  const avatar = avatars[profile.avatarId || 'capivara'];

  return (
    <div className="min-h-full p-5 bg-[#F6F7FB] text-[#252543] space-y-6 pb-24">
      {/* Standardized Header */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-[#5B5BD6] p-0.5 shadow-sm flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#F6F7FB] flex items-center justify-center text-xl">
                {avatar}
              </div>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#24A986] border-2 border-[#F6F7FB] flex items-center justify-center text-[9px] text-white font-bold">
              ✓
            </span>
          </div>

          <div>
            <h1 className="font-display text-xl font-bold text-[#252543] leading-none tracking-[-0.025em]">
              Olá, {profile.name}
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Pronto para aprender algo novo hoje?
            </p>
          </div>
        </div>

        {/* Quick lock button with Liquid Glass effect */}
        <button
          onClick={() => {
            playTapSound();
            onOpenParentGate();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-btn text-slate-600 text-xs font-bold active:scale-95 transition-all cursor-pointer hover:border-[#BDBDEB]"
        >
          <Lock className="w-3.5 h-3.5 text-[#5B5BD6]" />
          <span>Pais</span>
        </button>
      </div>

      <div className="rounded-[24px] bg-[#ECECFA] p-5 border border-[#DEDEF5] relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-[#252543]">
                Sequência de {streak} {streak === 1 ? 'dia' : 'dias'}
              </span>
              <p className="text-[11px] text-[#5B5BD6] font-semibold">
                {profile.xp > 0 ? 'Você está avançando no português!' : 'Comece sua primeira história hoje!'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full text-xs font-extrabold text-amber-700">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{profile.xp} XP</span>
          </div>
        </div>

        {/* Days Row */}
        <div className="grid grid-cols-7 gap-1.5 pt-1">
          {weekDays.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  item.completed
                    ? 'bg-[#5B5BD6] text-white shadow-sm'
                    : 'bg-white/70 text-slate-400 border border-white'
                }`}
              >
                {item.completed ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : (
                  <span>{item.day[0]}</span>
                )}
              </div>
              <span className="text-[10px] font-semibold text-slate-500">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid 2x2 of Categories */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.12em]">
            Categorias de Aventura
          </h2>
          <button
            onClick={() => {
              playTapSound();
              onOpenExploreVocab();
            }}
            className="text-xs font-bold text-[#5B5BD6] hover:underline cursor-pointer"
          >
            Ver todas
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Card 1: Na Escola */}
          <button
            type="button"
            aria-label="Abrir histórias na escola"
            onClick={() => handleCategoryClick(() => onSelectStory('primeiro_dia'))}
            className="group relative rounded-[22px] bg-[#E5E4FA] p-4 text-[#252543] cursor-pointer border border-[#D7D6F3] transition-all active:scale-97 flex flex-col justify-between min-h-[120px] hover:-translate-y-0.5"
          >
            <div>
              <div className="w-8 h-8 rounded-xl bg-white/75 text-[#5B5BD6] flex items-center justify-center mb-2">
                <School className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="font-extrabold text-sm leading-snug">Na Escola</h3>
              <p className="text-[11px] font-medium text-[#4A4A84]">
                Primeiro dia e rotina
              </p>
            </div>
            <div className="self-end mt-2 w-7 h-7 rounded-full liquid-glass-btn flex items-center justify-center shadow-xs group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-[#1E1B4B]" />
            </div>
          </button>

          {/* Card 2: Português */}
          <button
            type="button"
            aria-label="Abrir dicionário de português"
            onClick={() => handleCategoryClick(() => onOpenExploreVocab())}
            className="group relative rounded-[22px] bg-[#DDF4EC] p-4 text-[#252543] cursor-pointer border border-[#CBEADF] transition-all active:scale-97 flex flex-col justify-between min-h-[120px] hover:-translate-y-0.5"
          >
            <div>
              <div className="w-8 h-8 rounded-full bg-white/90 text-emerald-800 flex items-center justify-center mb-2 shadow-xs">
                <Languages className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="font-extrabold text-sm leading-snug">Português</h3>
              <p className="text-[11px] font-medium text-[#3E6B5E]">
                Dicionário bilíngue
              </p>
            </div>
            <div className="self-end mt-2 w-7 h-7 rounded-full liquid-glass-btn flex items-center justify-center shadow-xs group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-[#1E1B4B]" />
            </div>
          </button>

          {/* Card 3: Convivência */}
          <button
            type="button"
            aria-label="Abrir história sobre convivência"
            onClick={() => handleCategoryClick(() => onSelectStory('novos_amigos_quadra'))}
            className="group relative rounded-[22px] bg-[#FBE4E5] p-4 text-[#252543] cursor-pointer border border-[#F2D1D4] transition-all active:scale-97 flex flex-col justify-between min-h-[120px] hover:-translate-y-0.5"
          >
            <div>
              <div className="w-8 h-8 rounded-full bg-white/90 text-rose-700 flex items-center justify-center mb-2 shadow-xs">
                <Users2 className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="font-extrabold text-sm leading-snug">Convivência</h3>
              <p className="text-[11px] font-medium text-[#7D5157]">
                Amigos e recreio
              </p>
            </div>
            <div className="self-end mt-2 w-7 h-7 rounded-full liquid-glass-btn flex items-center justify-center shadow-xs group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-[#1E1B4B]" />
            </div>
          </button>

          {/* Card 4: Cotidiano */}
          <button
            type="button"
            aria-label="Abrir história do cotidiano"
            onClick={() => handleCategoryClick(() => onSelectStory('lancheira_especial'))}
            className="group relative rounded-[22px] bg-[#F9F0D5] p-4 text-[#252543] cursor-pointer border border-[#F1E4C0] transition-all active:scale-97 flex flex-col justify-between min-h-[120px] hover:-translate-y-0.5"
          >
            <div>
              <div className="w-8 h-8 rounded-full bg-white/90 text-amber-800 flex items-center justify-center mb-2 shadow-xs">
                <Compass className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3 className="font-extrabold text-sm leading-snug">Cotidiano</h3>
              <p className="text-[11px] font-medium text-[#75623B]">
                Expressões do dia a dia
              </p>
            </div>
            <div className="self-end mt-2 w-7 h-7 rounded-full liquid-glass-btn flex items-center justify-center shadow-xs group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-[#1E1B4B]" />
            </div>
          </button>
        </div>
      </div>

      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.12em]">Sua próxima aventura</h2>
          <span className="text-[11px] text-slate-500 font-semibold">{profile.storiesCompletedCount} concluída{profile.storiesCompletedCount === 1 ? '' : 's'}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            playTapSound();
            onSelectStory(nextStory.id);
          }}
          className="w-full rounded-[22px] bg-white p-4 border border-[#E7E8F1] text-left flex items-center gap-3.5 transition-all hover:border-[#BDBDEB] active:scale-[0.99] cursor-pointer shadow-[0_4px_12px_rgba(43,45,80,0.05)]"
        >
          <div className="w-11 h-11 rounded-xl bg-[#ECECFA] text-[#5B5BD6] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 stroke-[1.9]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.12em] font-bold text-[#5B5BD6]">{nextStory.category} · {nextStory.durationMinutes} min</p>
            <h3 className="font-display text-[16px] font-bold text-[#252543] leading-tight mt-0.5 truncate">{nextStory.title}</h3>
            <p className="text-[11px] text-slate-500 font-medium truncate mt-1">{nextStory.subtitle}</p>
          </div>
          <span className="w-9 h-9 rounded-full bg-[#5B5BD6] text-white flex items-center justify-center shrink-0">
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </section>

    </div>
  );
}
