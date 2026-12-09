import React, { useEffect } from 'react';
import {
  Trophy,
  Star,
  Sparkles,
  Flame,
  BookOpen,
  Home,
  CheckCircle2,
  Languages,
  Zap,
  HeartHandshake,
  MessageCircle,
} from 'lucide-react';
import { InteractiveStory, ChildChoiceLog, ChildProfile } from '../types';
import { playFanfare, playTapSound } from '../lib/soundFx';

interface StorySummaryViewProps {
  story: InteractiveStory;
  choicesMade: ChildChoiceLog[];
  profile?: ChildProfile;
  onBackToHome: () => void;
  onOpenExploreVocab: () => void;
}

export default function StorySummaryView({
  story,
  choicesMade,
  profile,
  onBackToHome,
  onOpenExploreVocab,
}: StorySummaryViewProps) {
  useEffect(() => {
    playFanfare();
  }, []);

  const totalWords = story.scenes.reduce(
    (acc, scene) => acc + scene.highlightedWords.length,
    0
  );

  const streakDays = profile?.streakDays || 1;

  return (
    <div className="min-h-full flex flex-col justify-between p-5 bg-[#FDFBF7] text-[#1E1B4B] pb-12 animate-screen-enter">
      {/* Top Tag with Liquid Glass pill */}
      <div className="flex justify-center pt-1">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full liquid-glass-btn text-[#00B894] text-xs font-extrabold tracking-wide border border-emerald-200 shadow-xs">
          <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
          Aventura Concluída com Sucesso!
        </span>
      </div>

      {/* Trophy & Celebration Visual */}
      <div className="my-4 flex flex-col items-center text-center space-y-4">
        <div className="relative animate-float-gentle">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#FFEAA7] via-[#FFAAA5] to-[#FF7675] flex items-center justify-center shadow-xl border-2 border-white">
            <Trophy className="w-12 h-12 text-white drop-shadow-md stroke-[2.2]" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-[#6C5CE7]">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[#1E1B4B]">
            Parabéns, {profile?.name || 'Explorador'}!
          </h1>
          <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
            Você concluiu a história <strong className="text-[#6C5CE7]">"{story.title}"</strong> e praticou expressões em português essenciais para a sua adaptação no Brasil.
          </p>
        </div>

        {/* Rewards Summary Box */}
        <div className="w-full rounded-[28px] bg-white p-4.5 border border-slate-200/90 shadow-sm space-y-3.5 text-left">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Recompensas Conquistadas
            </h3>
            <span className="text-[11px] font-extrabold text-[#6C5CE7] flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              Nível em Alta
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {/* XP Bonus */}
            <div className="p-3 rounded-2xl bg-[#F1EEFF] flex flex-col items-center text-center gap-1 border border-purple-100 shadow-xs">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span className="text-sm font-extrabold text-[#6C5CE7]">+50 XP</span>
              <span className="text-[10px] text-slate-500 font-bold">Experiência</span>
            </div>

            {/* Words Practiced */}
            <div className="p-3 rounded-2xl bg-[#E8FDF5] flex flex-col items-center text-center gap-1 border border-emerald-100 shadow-xs">
              <Languages className="w-5 h-5 text-[#00B894]" />
              <span className="text-sm font-extrabold text-[#00B894]">+{totalWords}</span>
              <span className="text-[10px] text-slate-500 font-bold">Palavras PT</span>
            </div>

            {/* Streak Maintained */}
            <div className="p-3 rounded-2xl bg-[#FFF7ED] flex flex-col items-center text-center gap-1 border border-orange-100 shadow-xs">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              <span className="text-sm font-extrabold text-orange-600">{streakDays} Dias</span>
              <span className="text-[10px] text-slate-500 font-bold">Sequência</span>
            </div>
          </div>

          {/* Choices Summary */}
          {choicesMade.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#1E1B4B]">
                <span>Suas Decisões na História:</span>
                <span className="text-[10px] text-slate-400 font-bold">{choicesMade.length} escolhas registradas</span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto no-scrollbar">
                {choicesMade.map((choice, i) => {
                  const isPositive = choice.badgeType === 'positive';
                  return (
                    <div
                      key={choice.id || i}
                      className="p-2.5 rounded-xl bg-[#FDFBF7] border border-slate-100 text-left flex items-start gap-2"
                    >
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                        isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {isPositive ? <HeartHandshake className="w-3 h-3" /> : <MessageCircle className="w-3 h-3" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold text-[#6C5CE7] truncate">{choice.sceneTitle}</span>
                          <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
                            isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {choice.competencyTag}
                          </span>
                        </div>
                        <p className="text-[11px] font-bold text-slate-700 truncate mt-0.5">
                          "{choice.choiceText}"
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="p-3 rounded-2xl bg-[#FDFBF7] border border-slate-100 text-left flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#00B894] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-extrabold text-[#1E1B4B] block">
                Suas decisões foram registradas com sucesso!
              </span>
              <p className="text-[10px] text-slate-500 mt-0.5 font-medium leading-relaxed">
                Os seus responsáveis já podem visualizar as reflexões pedagógicas e feedback de adaptação no Painel dos Pais.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons with Liquid Glass */}
      <div className="flex flex-col gap-2.5">
        <button
          onClick={() => {
            playTapSound();
            onBackToHome();
          }}
          className="w-full py-4 px-6 rounded-full liquid-glass-primary text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer hover:brightness-110"
        >
          <Home className="w-4 h-4" />
          <span>Voltar ao Início</span>
        </button>

        <button
          onClick={() => {
            playTapSound();
            onOpenExploreVocab();
          }}
          className="w-full py-3.5 px-6 rounded-full liquid-glass-btn text-slate-700 font-extrabold text-xs flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer hover:border-[#6C5CE7]"
        >
          <BookOpen className="w-4 h-4 text-[#6C5CE7]" />
          <span>Explorar Dicionário & Mais Histórias</span>
        </button>
      </div>
    </div>
  );
}
