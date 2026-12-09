import React from 'react';
import {
  School,
  Smile,
  BookOpen,
  Palette,
  Trophy,
  Users,
  UtensilsCrossed,
  Heart,
  Globe,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';

interface SceneIllustrationProps {
  type:
    | 'classroom'
    | 'recess'
    | 'art_supplies'
    | 'court_circle'
    | 'team_play'
    | 'lunchbox'
    | 'conversation'
    | 'friendship';
}

export default function SceneIllustration({ type }: SceneIllustrationProps) {
  switch (type) {
    case 'classroom':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#EDE9FE] via-[#F3E8FF] to-[#E0E7FF] p-4 flex items-center justify-center relative overflow-hidden border border-purple-200/50 shadow-sm">
          {/* Soft background light */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/50 blur-xl pointer-events-none" />
          <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-purple-300/20 blur-lg pointer-events-none" />

          {/* Clean Visual Scene */}
          <div className="flex items-center justify-center gap-4 z-10">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md border-2 border-purple-100 flex items-center justify-center text-[#6C5CE7]">
                <School className="w-8 h-8 stroke-[2.2]" />
              </div>
              <span className="text-xs font-extrabold text-[#1E1B4B]">
                Professora Camila
              </span>
            </div>

            <div className="max-w-[190px] rounded-2xl bg-white/95 p-3.5 shadow-md border border-purple-100/80">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#6C5CE7] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sala de Aula</span>
              </div>
              <p className="text-xs font-bold text-slate-700 leading-snug">
                "Seja muito bem-vindo ao Brasil! 🎉"
              </p>
            </div>
          </div>
        </div>
      );

    case 'recess':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#FEF3C7] via-[#FFFBEB] to-[#FED7AA] p-4 flex items-center justify-center relative overflow-hidden border border-amber-200/50 shadow-sm">
          <div className="absolute right-0 top-0 w-32 h-32 rounded-full bg-amber-300/20 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-5 z-10">
            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-amber-100 flex items-center justify-center text-amber-600">
                <Users className="w-7 h-7 stroke-[2.2]" />
              </div>
              <span className="text-xs font-extrabold text-[#1E1B4B]">Amigos no Pátio</span>
            </div>

            <div className="w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-rose-500">
              <Heart className="w-4 h-4 fill-rose-500" />
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-amber-100 flex items-center justify-center text-orange-500">
                <Smile className="w-7 h-7 stroke-[2.2]" />
              </div>
              <span className="text-xs font-extrabold text-[#1E1B4B]">Hora do Recreio</span>
            </div>
          </div>
        </div>
      );

    case 'art_supplies':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#FCE7F3] via-[#FDF2F8] to-[#DDD6FE] p-4 flex items-center justify-center relative overflow-hidden border border-pink-200/50 shadow-sm">
          <div className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-pink-300/20 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-4 z-10">
            <div className="flex gap-1.5 items-end">
              {['#6C5CE7', '#00B894', '#FD79A8', '#FDCB6E'].map((c, i) => (
                <div
                  key={i}
                  className="w-3 rounded-full shadow-xs"
                  style={{ backgroundColor: c, height: `${36 + i * 8}px` }}
                />
              ))}
            </div>

            <div className="max-w-[190px] rounded-2xl bg-white/95 p-3.5 shadow-md border border-pink-100">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-pink-600 mb-1">
                <Palette className="w-3.5 h-3.5" />
                <span>Aula de Artes</span>
              </div>
              <p className="text-xs font-bold text-slate-700 leading-snug">
                Compartilhando lápis de cor e imaginação!
              </p>
            </div>
          </div>
        </div>
      );

    case 'court_circle':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#BAE6FD] p-4 flex items-center justify-center relative overflow-hidden border border-sky-200/50 shadow-sm">
          <div className="absolute right-4 bottom-2 w-32 h-32 rounded-full bg-sky-300/20 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-4 z-10">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-sky-100 flex items-center justify-center text-sky-600">
              <Trophy className="w-7 h-7 stroke-[2.2]" />
            </div>

            <div className="max-w-[200px] rounded-2xl bg-white/95 p-3.5 shadow-md border border-sky-100">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-700 mb-1">
                <Globe className="w-3.5 h-3.5" />
                <span>Roda de Apresentação</span>
              </div>
              <p className="text-xs font-bold text-slate-700 leading-snug">
                "Meu nome é Mateo e vim da Venezuela!"
              </p>
            </div>
          </div>
        </div>
      );

    case 'team_play':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#DCFCE7] via-[#F0FDF4] to-[#BBF7D0] p-4 flex items-center justify-center relative overflow-hidden border border-emerald-200/50 shadow-sm">
          <div className="absolute left-6 top-4 w-32 h-32 rounded-full bg-emerald-300/20 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-4 z-10">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-emerald-100 flex items-center justify-center text-[#00B894]">
              <HeartHandshake className="w-8 h-8 stroke-[2.2]" />
            </div>

            <div className="max-w-[190px] rounded-2xl bg-white/95 p-3.5 shadow-md border border-emerald-100">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Espírito de Equipe</span>
              </div>
              <p className="text-xs font-bold text-slate-700 leading-snug">
                "Você está bem? Dá a mão aqui!"
              </p>
            </div>
          </div>
        </div>
      );

    case 'lunchbox':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#FEFCE8] via-[#FFF7ED] to-[#FFEDD5] p-4 flex items-center justify-center relative overflow-hidden border border-amber-200/50 shadow-sm">
          <div className="absolute right-0 bottom-0 w-32 h-32 rounded-full bg-amber-300/20 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-4 z-10">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-amber-100 flex items-center justify-center text-amber-600">
              <UtensilsCrossed className="w-7 h-7 stroke-[2.2]" />
            </div>

            <div className="max-w-[200px] rounded-2xl bg-white/95 p-3.5 shadow-md border border-amber-100">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Hora do Lanche</span>
              </div>
              <p className="text-xs font-bold text-slate-700 leading-snug">
                Pão de queijo quentinho e suco de maracujá!
              </p>
            </div>
          </div>
        </div>
      );

    case 'conversation':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#EFF6FF] via-[#F5F3FF] to-[#EDE9FE] p-4 flex items-center justify-center relative overflow-hidden border border-blue-200/50 shadow-sm">
          <div className="absolute right-0 bottom-0 w-32 h-32 rounded-full bg-blue-300/15 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-3 z-10">
            <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-blue-100 flex items-center justify-center text-[#6C5CE7]">
              <Smile className="w-6 h-6 stroke-[2.2]" />
            </div>

            <div className="space-y-1 max-w-[170px]">
              <div className="bg-[#6C5CE7] text-white text-xs font-bold px-3 py-1.5 rounded-2xl rounded-tl-sm shadow-xs">
                "De onde você é?"
              </div>
              <div className="bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-2xl rounded-tr-sm border border-slate-200 shadow-xs ml-3">
                "Venezuela! 🇻🇪"
              </div>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-pink-100 flex items-center justify-center text-rose-500">
              <Heart className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>
        </div>
      );

    case 'friendship':
      return (
        <div className="w-full h-40 rounded-[28px] bg-gradient-to-br from-[#FDF4FF] via-[#FCE7F3] to-[#FFDDF4] p-4 flex items-center justify-center relative overflow-hidden border border-pink-200/50 shadow-sm">
          <div className="absolute right-0 top-0 w-32 h-32 rounded-full bg-pink-300/20 blur-xl pointer-events-none" />

          <div className="flex items-center justify-center gap-3 z-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-white shadow-md">
              <Smile className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-rose-500">
              <Heart className="w-4 h-4 fill-rose-500" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00B894] to-[#00cba0] flex items-center justify-center text-white shadow-md">
              <Smile className="w-6 h-6 stroke-[2.2]" />
            </div>

            <div className="ml-2">
              <span className="text-xs font-extrabold text-[#1E1B4B] block">
                Novo Amigo! 💜
              </span>
              <span className="text-[11px] text-slate-500 font-semibold">
                Amizade na escola
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
