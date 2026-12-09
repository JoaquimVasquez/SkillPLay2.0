import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { playTapSound } from '../lib/soundFx';

interface Props {
  onComplete: (name: string, avatarId: string) => void;
}

const AVATARS = [
  { id: 'capivara', emoji: '🦫', label: 'Capivara' },
  { id: 'raposa', emoji: '🦊', label: 'Raposa' },
  { id: 'panda', emoji: '🐼', label: 'Panda' },
  { id: 'coelho', emoji: '🐰', label: 'Coelho' },
  { id: 'leao', emoji: '🦁', label: 'Leão' },
  { id: 'coruja', emoji: '🦉', label: 'Coruja' },
];

export default function ProfileSetupView({ onComplete }: Props) {
  const [name, setName] = useState('');
  const [avatarId, setAvatarId] = useState('capivara');

  const complete = () => {
    if (!name.trim()) return;
    playTapSound();
    onComplete(name.trim(), avatarId);
  };

  return (
    <main className="min-h-full bg-[#F6F7FB] px-6 py-8 text-[#252543]">
      <div className="mx-auto flex min-h-[80vh] max-w-sm flex-col justify-center">
        <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECEAFF] px-3 py-1.5 text-[11px] font-extrabold text-[#5B5BD6]">
          <Sparkles className="h-3.5 w-3.5" /> Vamos começar
        </span>
        <h1 className="font-display text-[30px] font-extrabold leading-tight tracking-[-0.04em]">Como podemos te chamar?</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">Escolha um companheiro para a sua aventura em português.</p>

        <label className="mt-7 text-xs font-extrabold text-slate-600">NOME</label>
        <input
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && complete()}
          placeholder="Seu nome"
          maxLength={24}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base font-bold outline-none transition focus:border-[#5B5BD6] focus:ring-4 focus:ring-[#ECEAFF]"
        />

        <p className="mt-6 text-xs font-extrabold text-slate-600">ESCOLHA SEU AVATAR</p>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {AVATARS.map((avatar) => (
            <button
              key={avatar.id}
              onClick={() => {
                playTapSound();
                setAvatarId(avatar.id);
              }}
              aria-label={'Escolher ' + avatar.label}
              aria-pressed={avatarId === avatar.id}
              className={'relative flex aspect-square flex-col items-center justify-center rounded-2xl border-2 text-3xl transition active:scale-95 ' + (avatarId === avatar.id ? 'border-[#5B5BD6] bg-[#ECEAFF] shadow-sm' : 'border-white bg-white hover:border-[#D9D8F5]')}
            >
              <span>{avatar.emoji}</span>
              <span className="mt-1 text-[10px] font-bold text-slate-500">{avatar.label}</span>
              {avatarId === avatar.id && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#5B5BD6]" />}
            </button>
          ))}
        </div>

        <button
          onClick={complete}
          disabled={!name.trim()}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#34347A] py-4 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(52,52,122,0.18)] disabled:bg-slate-200 disabled:text-slate-400"
        >
          Começar a brincar <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
