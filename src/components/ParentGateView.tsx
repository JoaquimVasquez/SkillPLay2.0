import React, { useState } from 'react';
import { ShieldCheck, ChevronLeft, Delete, KeyRound, Mail, LoaderCircle } from 'lucide-react';
import { playTapSound, playSuccessChime } from '../lib/soundFx';
import { getParentPin } from '../services/parentAccessService';
import { signInParent, signUpParent } from '../services/parentAuthService';

interface ParentGateViewProps { onSuccess: () => void; onBack: () => void; }

export default function ParentGateView({ onSuccess, onBack }: ParentGateViewProps) {
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [accessMode, setAccessMode] = useState<'pin' | 'account'>('pin');
  const [accountMode, setAccountMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountMessage, setAccountMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const correctPin = getParentPin();

  const handleKeyPress = (num: string) => {
    playTapSound();
    if (pin.length >= 4) return;
    const nextPin = pin + num;
    setPin(nextPin); setErrorMsg('');
    if (nextPin.length === 4) {
      if (nextPin === correctPin) { playSuccessChime(); setTimeout(onSuccess, 220); }
      else { setErrorMsg('PIN incorreto. Tente novamente.'); setTimeout(() => setPin(''), 600); }
    }
  };

  const submitAccount = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) {
      setAccountMessage('Informe um e-mail válido e uma senha de pelo menos 6 caracteres.'); return;
    }
    setIsSubmitting(true);
    const result = accountMode === 'signin' ? await signInParent(email, password) : await signUpParent(email, password);
    setIsSubmitting(false); setAccountMessage(result.message);
    if (result.ok && !('needsConfirmation' in result && result.needsConfirmation)) {
      playSuccessChime(); setTimeout(onSuccess, 220);
    }
  };

  return <div className="min-h-full flex flex-col justify-between p-6 bg-[#FDFBF7] text-[#1E1B4B] pb-10">
    <div className="flex items-center justify-between pt-1">
      <button onClick={() => { playTapSound(); onBack(); }} className="w-10 h-10 rounded-full liquid-glass-btn flex items-center justify-center text-slate-700 hover:border-[#6C5CE7] active:scale-95 transition-all shadow-xs" aria-label="Voltar"><ChevronLeft className="w-5 h-5" /></button>
      <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Controle Parental</span><div className="w-10 h-10" />
    </div>
    <div className="my-auto flex flex-col items-center text-center space-y-4 max-w-xs mx-auto">
      <div className="w-16 h-16 rounded-3xl bg-[#F1EEFF] text-[#6C5CE7] flex items-center justify-center shadow-sm border border-purple-100"><ShieldCheck className="w-8 h-8 stroke-[2.2]" /></div>
      <div className="space-y-1"><h1 className="text-xl font-extrabold text-[#1E1B4B]">Área dos Responsáveis</h1><p className="text-xs text-slate-500 font-medium">Use o PIN deste aparelho ou uma conta de responsável.</p></div>
      <div className="flex w-full rounded-xl bg-slate-100 p-1 text-[11px] font-bold">
        <button type="button" onClick={() => setAccessMode('pin')} className={'flex-1 rounded-lg px-2 py-2 transition ' + (accessMode === 'pin' ? 'bg-white text-[#4d4ca7] shadow-sm' : 'text-slate-500')}><KeyRound className="mr-1 inline h-3.5 w-3.5" />PIN</button>
        <button type="button" onClick={() => setAccessMode('account')} className={'flex-1 rounded-lg px-2 py-2 transition ' + (accessMode === 'account' ? 'bg-white text-[#4d4ca7] shadow-sm' : 'text-slate-500')}><Mail className="mr-1 inline h-3.5 w-3.5" />Conta</button>
      </div>
      {accessMode === 'pin' ? <>
        <div className="flex items-center gap-3 py-2">{[0, 1, 2, 3].map((idx) => <div key={idx} className={'w-4 h-4 rounded-full transition-all duration-200 ' + (pin.length > idx ? 'liquid-glass-primary scale-110 shadow-xs' : 'bg-slate-200 border border-slate-300')} />)}</div>
        {errorMsg ? <p className="text-xs text-red-500 font-bold animate-shake">{errorMsg}</p> : <p className="text-[11px] text-slate-400 font-semibold">Este espaço é reservado aos responsáveis.</p>}
        <div className="grid grid-cols-3 gap-3 w-full pt-2">{['1','2','3','4','5','6','7','8','9'].map((digit) => <button key={digit} type="button" onClick={() => handleKeyPress(digit)} className="h-13 rounded-2xl liquid-glass-btn text-lg font-extrabold text-[#1E1B4B] shadow-xs hover:border-[#6C5CE7] active:scale-95 transition-all flex items-center justify-center">{digit}</button>)}<div /><button type="button" onClick={() => handleKeyPress('0')} className="h-13 rounded-2xl liquid-glass-btn text-lg font-extrabold text-[#1E1B4B] shadow-xs hover:border-[#6C5CE7] active:scale-95 transition-all flex items-center justify-center">0</button><button type="button" onClick={() => { playTapSound(); setPin((value) => value.slice(0, -1)); setErrorMsg(''); }} className="h-13 rounded-2xl liquid-glass-btn text-[#1E1B4B] shadow-xs hover:bg-slate-100 active:scale-95 transition-all flex items-center justify-center" aria-label="Apagar PIN"><Delete className="w-5 h-5 text-slate-500" /></button></div>
      </> : <form className="w-full space-y-3 pt-1 text-left" onSubmit={submitAccount}>
        <div className="flex rounded-xl bg-slate-100 p-1 text-[11px] font-bold"><button type="button" onClick={() => setAccountMode('signin')} className={'flex-1 rounded-lg py-2 ' + (accountMode === 'signin' ? 'bg-white text-[#4d4ca7] shadow-sm' : 'text-slate-500')}>Entrar</button><button type="button" onClick={() => setAccountMode('signup')} className={'flex-1 rounded-lg py-2 ' + (accountMode === 'signup' ? 'bg-white text-[#4d4ca7] shadow-sm' : 'text-slate-500')}>Criar conta</button></div>
        <label className="block text-[11px] font-bold text-slate-600">E-mail<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" placeholder="responsavel@exemplo.com" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-medium outline-none focus:border-[#6C5CE7]" /></label>
        <label className="block text-[11px] font-bold text-slate-600">Senha<input value={password} onChange={(event) => setPassword(event.target.value)} type="password" autoComplete={accountMode === 'signin' ? 'current-password' : 'new-password'} placeholder="Mínimo de 6 caracteres" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-medium outline-none focus:border-[#6C5CE7]" /></label>
        {accountMessage && <p role="status" className="text-center text-[11px] font-semibold text-slate-500">{accountMessage}</p>}
        <button disabled={isSubmitting} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#34347A] py-3 text-xs font-extrabold text-white disabled:opacity-60">{isSubmitting && <LoaderCircle className="h-4 w-4 animate-spin" />}{accountMode === 'signin' ? 'Entrar com conta' : 'Criar conta'}</button>
        <p className="text-center text-[10px] leading-relaxed text-slate-400">A conta é destinada ao responsável. Não use dados pessoais da criança para criar o acesso.</p>
      </form>}
    </div>
    <p className="pt-4 text-center text-[11px] leading-relaxed text-slate-400">O painel protege os dados de acompanhamento da criança.</p>
  </div>;
}
