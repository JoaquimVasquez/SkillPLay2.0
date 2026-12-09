import React from 'react';
import { BookOpen, Flame, Languages, Medal, ArrowRight } from 'lucide-react';
import { ChildProfile } from '../types';
import { playTapSound } from '../lib/soundFx';

interface StudentProgressViewProps {
  profile: ChildProfile;
  onOpenExplore: () => void;
}

export default function StudentProgressView({ profile, onOpenExplore }: StudentProgressViewProps) {
  const completed = profile.storiesCompletedCount;
  const totalWords = profile.wordsLearnedCount;
  const progress = Math.min(100, Math.round((completed / 3) * 100));

  return (
    <div className="min-h-full p-5 pb-24 bg-[#F6F7FB] text-[#252543] space-y-5 animate-screen-enter">
      <header className="pt-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5B5BD6]">Minha jornada</p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-[-0.03em]">Seu progresso</h1>
        <p className="mt-1 text-xs font-medium text-slate-500">Pequenos passos fazem grandes descobertas.</p>
      </header>

      <section className="rounded-[24px] border border-[#DEDEF5] bg-[#ECECFA] p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-[#5B5BD6]">Jornada de histórias</p>
            <p className="mt-1 font-display text-2xl font-bold">{completed} de 3</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/80 text-[#5B5BD6] flex items-center justify-center">
            <Medal className="w-6 h-6 stroke-[1.8]" />
          </div>
        </div>
        <div className="mt-4 h-2 rounded-full bg-white/70 overflow-hidden">
          <div className="h-full rounded-full bg-[#5B5BD6] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-[20px] bg-white border border-[#E7E8F1] p-4">
          <BookOpen className="w-5 h-5 text-[#5B5BD6] stroke-[1.8]" />
          <p className="mt-3 font-display text-xl font-bold">{completed}</p>
          <p className="text-[11px] font-medium text-slate-500">histórias concluídas</p>
        </div>
        <div className="rounded-[20px] bg-white border border-[#E7E8F1] p-4">
          <Languages className="w-5 h-5 text-[#24A986] stroke-[1.8]" />
          <p className="mt-3 font-display text-xl font-bold">{totalWords}</p>
          <p className="text-[11px] font-medium text-slate-500">palavras praticadas</p>
        </div>
      </section>

      <section className="rounded-[20px] bg-white border border-[#E7E8F1] p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
          <Flame className="w-5 h-5 fill-orange-500" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold">Sequência de {profile.streakDays} dia{profile.streakDays === 1 ? '' : 's'}</p>
          <p className="text-[11px] text-slate-500">Continue praticando no seu ritmo.</p>
        </div>
      </section>

      <button
        type="button"
        onClick={() => { playTapSound(); onOpenExplore(); }}
        className="w-full rounded-2xl bg-[#252543] py-3.5 px-4 text-sm font-bold text-white flex items-center justify-center gap-2 active:scale-[0.98]"
      >
        Explorar novas palavras <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
