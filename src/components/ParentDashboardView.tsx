import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, BarChart3, BookOpen, ChevronRight, Cloud, Download, HeartHandshake,
  Lightbulb, LockKeyhole, RefreshCw, Settings2, Share2, Trash2, UserPlus, X,
} from 'lucide-react';
import { ChildChoiceLog, ChildProfile } from '../types';
import {
  exportLogsAsCSV, exportLogsAsJSON, getPendingProgressCount,
  getPendingSyncCount, syncPendingLogsToSupabase, syncPendingProgressToSupabase,
} from '../services/choiceLogService';
import { getSupabaseConfig, saveSupabaseConfig, testSupabaseConnection } from '../lib/supabase';
import { setParentPin } from '../services/parentAccessService';
import { playSuccessChime, playTapSound } from '../lib/soundFx';

interface Props {
  profile: ChildProfile;
  choiceLogs: ChildChoiceLog[];
  onBackToStudent: () => void;
  onResetSession: (name: string, age: number, language: 'ES' | 'EN' | 'PT' | 'OUTRO') => void;
  onResetApp: () => void;
}

type View = 'overview' | 'details';

const Metric = ({ label, value, tone }: { label: string; value: number; tone: string }) => (
  <div className="rounded-2xl border border-slate-100 bg-white px-3 py-3 shadow-[0_5px_18px_rgba(43,45,80,0.04)]">
    <span className={'inline-flex rounded-lg px-2 py-1 text-[11px] font-extrabold ' + tone}>{value}%</span>
    <p className="mt-2 text-[11px] font-bold leading-tight text-slate-500">{label}</p>
  </div>
);

export default function ParentDashboardView({ profile, choiceLogs, onBackToStudent, onResetSession, onResetApp }: Props) {
  const [view, setView] = useState<View>('overview');
  const [showAdmin, setShowAdmin] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showNewStudent, setShowNewStudent] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [inputUrl, setInputUrl] = useState('');
  const [inputKey, setInputKey] = useState('');
  const [newPin, setNewPin] = useState('');
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(7);
  const [newLanguage, setNewLanguage] = useState<'ES' | 'EN' | 'PT' | 'OUTRO'>('ES');

  const refreshPending = () => setPendingCount(getPendingSyncCount() + getPendingProgressCount());
  useEffect(() => {
    const config = getSupabaseConfig();
    setInputUrl(config.url);
    setInputKey(config.key);
    refreshPending();
  }, []);

  const recent = choiceLogs[0];
  const hesitation = choiceLogs.find((item) => item.badgeType === 'hesitation');
  const practiceText = hesitation
    ? 'Brinquem de pedir algo em português e celebrem a tentativa, mesmo quando houver erro.'
    : 'Peça para a criança ensinar uma palavra nova. Por alguns minutos, ela pode ser a professora.';
  const report = useMemo(() => [
    'SkillPlay — resumo de ' + profile.name,
    'Adaptação: ' + profile.adaptationStatus,
    'Histórias concluídas: ' + profile.storiesCompletedCount,
    'Palavras praticadas: ' + profile.wordsLearnedCount,
    'Comunicação: ' + profile.competencies.comunicacao + '%',
    'Português: ' + profile.competencies.compreensaoPT + '%',
    'Convivência: ' + profile.competencies.convivencia + '%',
  ].join('\n'), [profile]);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'SkillPlay', text: report });
      else {
        await navigator.clipboard.writeText(report);
        setMessage('Resumo copiado para a área de transferência.');
      }
      setShowShare(false);
    } catch {
      setMessage('Não foi possível compartilhar agora.');
    }
  };

  const saveConnection = async () => {
    saveSupabaseConfig(inputUrl, inputKey);
    const result = await testSupabaseConnection();
    setMessage(result.message);
  };

  const sync = async () => {
    setIsSyncing(true);
    const results = await Promise.all([syncPendingLogsToSupabase(), syncPendingProgressToSupabase()]);
    setIsSyncing(false);
    refreshPending();
    const ok = results[0].success && results[1].success;
    setMessage(ok ? String(results[0].syncedCount + results[1].syncedCount) + ' item(ns) sincronizado(s).' : results[0].success ? results[1].message : results[0].message);
    if (ok) playSuccessChime();
  };

  const savePin = () => {
    try {
      setParentPin(newPin);
      setNewPin('');
      setMessage('PIN atualizado neste dispositivo.');
      playSuccessChime();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Não foi possível salvar o PIN.');
    }
  };

  const startNewStudent = () => {
    if (!newName.trim()) return;
    onResetSession(newName.trim(), newAge, newLanguage);
    setNewName('');
    setShowNewStudent(false);
    setShowAdmin(false);
    playSuccessChime();
  };

  const clear = () => {
    onResetApp();
    setShowClearConfirm(false);
  };

  return (
    <div className="min-h-full bg-[#F6F7FB] px-5 pb-28 pt-5 text-[#252543]">
      <header className="flex items-center justify-between">
        <button onClick={onBackToStudent} aria-label="Voltar para a área da criança" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm"><ArrowLeft className="h-5 w-5" /></button>
        <div className="text-center">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#5B5BD6]">Área da família</p>
          <h1 className="mt-0.5 text-base font-extrabold">Acompanhar {profile.name}</h1>
        </div>
        <button onClick={() => setShowAdmin(true)} aria-label="Abrir administração" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm"><Settings2 className="h-5 w-5" /></button>
      </header>

      <div className="mt-6 flex rounded-xl bg-[#EAEAF4] p-1">
        <button onClick={() => { playTapSound(); setView('overview'); }} className={'flex-1 rounded-lg py-2 text-xs font-extrabold ' + (view === 'overview' ? 'bg-white text-[#3E3E89] shadow-sm' : 'text-slate-500')}>Resumo</button>
        <button onClick={() => { playTapSound(); setView('details'); }} className={'flex-1 rounded-lg py-2 text-xs font-extrabold ' + (view === 'details' ? 'bg-white text-[#3E3E89] shadow-sm' : 'text-slate-500')}>Detalhes</button>
      </div>

      {view === 'overview' ? (
        <main className="mt-5 space-y-4">
          <section className="rounded-[26px] bg-[#34347A] p-5 text-white shadow-[0_14px_28px_rgba(52,52,122,0.18)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#C9C9FF]">Como foi hoje</p>
                <h2 className="mt-1 text-xl font-extrabold">{profile.adaptationStatus}</h2>
                <p className="mt-2 max-w-[235px] text-xs leading-relaxed text-indigo-100">{recent ? profile.name + ' praticou ' + recent.competencyTag.toLowerCase() + ' em uma atividade recente.' : 'Comecem uma aventura para registrar os primeiros avanços.'}</p>
              </div>
              <div className="rounded-2xl bg-white/12 p-3 text-[#E5E4FF]"><HeartHandshake className="h-7 w-7" /></div>
            </div>
            <div className="mt-4 flex gap-2 border-t border-white/15 pt-4">
              <span className="rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold">{profile.streakDays} dia(s) de sequência</span>
              <span className="rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold">{profile.xp} XP</span>
            </div>
          </section>

          <section>
            <div className="mb-2 flex items-center justify-between"><h2 className="text-sm font-extrabold">Evolução até agora</h2><button onClick={() => setView('details')} className="text-xs font-bold text-[#5B5BD6]">Ver detalhes</button></div>
            <div className="grid grid-cols-3 gap-2">
              <Metric label="Comunicação" value={profile.competencies.comunicacao} tone="bg-[#F0EEFF] text-[#5B5BD6]" />
              <Metric label="Português" value={profile.competencies.compreensaoPT} tone="bg-[#E8F8F2] text-[#16866D]" />
              <Metric label="Convivência" value={profile.competencies.convivencia} tone="bg-[#FFF3E3] text-[#C96A12]" />
            </div>
          </section>

          <section className="rounded-[22px] border border-slate-100 bg-white p-4 shadow-[0_5px_18px_rgba(43,45,80,0.04)]">
            <div className="flex gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF3E3] text-[#C96A12]"><Lightbulb className="h-5 w-5" /></div><div><h2 className="text-sm font-extrabold">Pequena prática para hoje</h2><p className="mt-1 text-xs leading-relaxed text-slate-500">{practiceText}</p></div></div>
          </section>

          <button onClick={() => setShowShare(true)} className="flex w-full items-center justify-between rounded-2xl border border-[#DEDDF8] bg-[#F1F0FF] px-4 py-3.5 text-left">
            <span className="flex items-center gap-2 text-xs font-extrabold text-[#4D4CA7]"><Share2 className="h-4 w-4" /> Compartilhar resumo</span><ChevronRight className="h-4 w-4 text-[#5B5BD6]" />
          </button>
        </main>
      ) : (
        <main className="mt-5 space-y-4">
          <section className="rounded-[22px] border border-slate-100 bg-white p-4">
            <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[#5B5BD6]" /><h2 className="text-sm font-extrabold">Aprendizagem</h2></div>
            <dl className="mt-4 divide-y divide-slate-100">
              <div className="flex items-center justify-between py-3 text-xs"><dt className="text-slate-500">Histórias concluídas</dt><dd className="font-extrabold">{profile.storiesCompletedCount}</dd></div>
              <div className="flex items-center justify-between py-3 text-xs"><dt className="text-slate-500">Palavras praticadas</dt><dd className="font-extrabold">{profile.wordsLearnedCount}</dd></div>
              <div className="flex items-center justify-between py-3 text-xs"><dt className="text-slate-500">Sequência atual</dt><dd className="font-extrabold">{profile.streakDays} dia(s)</dd></div>
            </dl>
          </section>
          <section className="rounded-[22px] border border-slate-100 bg-white p-4">
            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-[#16866D]" /><h2 className="text-sm font-extrabold">Atividades recentes</h2></div>
            {choiceLogs.length ? <div className="mt-3 space-y-2">{choiceLogs.slice(0, 5).map((log) => <div key={log.id} className="rounded-xl bg-slate-50 px-3 py-2.5"><p className="text-xs font-bold text-slate-700">{log.sceneTitle}</p><p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">{log.choiceText}</p></div>)}</div> : <p className="mt-3 text-xs leading-relaxed text-slate-500">As escolhas feitas nas histórias aparecerão aqui.</p>}
          </section>
        </main>
      )}

      {showShare && <Modal title="Compartilhar resumo" onClose={() => setShowShare(false)}><p className="text-xs leading-relaxed text-slate-500">Compartilhe apenas com pessoas que acompanham a criança.</p><button onClick={share} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#34347A] py-3 text-xs font-extrabold text-white"><Share2 className="h-4 w-4" /> Compartilhar</button></Modal>}

      {showAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 p-4 sm:flex sm:items-center sm:justify-center">
          <div className="ml-auto flex h-full w-full max-w-md flex-col rounded-[28px] bg-[#F8F9FC] shadow-2xl sm:h-auto sm:max-h-[90vh]">
            <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#5B5BD6]">Uso técnico</p><h2 className="text-base font-extrabold">Administração do piloto</h2></div><button onClick={() => setShowAdmin(false)} aria-label="Fechar administração" className="rounded-xl p-2 text-slate-500"><X className="h-5 w-5" /></button></header>
            <div className="space-y-4 overflow-y-auto p-5">
              <p className="text-xs leading-relaxed text-slate-500">Ações de dados, conexão e acesso ficam separadas do acompanhamento da criança.</p>
              {message && <p className="rounded-xl bg-[#EEFCF7] px-3 py-2 text-xs font-medium text-[#16866D]">{message}</p>}
              <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2"><Cloud className="h-4 w-4 text-[#5B5BD6]" /><h3 className="text-sm font-extrabold">Sincronização</h3></div>
                <p className="text-xs text-slate-500">{pendingCount ? String(pendingCount) + ' item(ns) aguardando envio.' : 'Nenhum dado pendente.'}</p>
                <button onClick={sync} disabled={isSyncing} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0EEFF] py-2.5 text-xs font-extrabold text-[#4D4CA7] disabled:opacity-60"><RefreshCw className={'h-4 w-4 ' + (isSyncing ? 'animate-spin' : '')} /> Sincronizar agora</button>
                <details><summary className="cursor-pointer text-xs font-bold text-slate-600">Configurar Supabase</summary><div className="mt-3 space-y-2"><input value={inputUrl} onChange={(event) => setInputUrl(event.target.value)} placeholder="URL do projeto" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" /><textarea value={inputKey} onChange={(event) => setInputKey(event.target.value)} placeholder="Anon key" rows={2} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" /><button onClick={saveConnection} className="w-full rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-600">Salvar e testar conexão</button></div></details>
              </section>
              <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-[#5B5BD6]" /><h3 className="text-sm font-extrabold">Acesso dos responsáveis</h3></div><div className="flex gap-2"><input type="password" inputMode="numeric" maxLength={8} value={newPin} onChange={(event) => setNewPin(event.target.value.replace(/\D/g, ''))} placeholder="Novo PIN (4 a 8 números)" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs" /><button onClick={savePin} disabled={newPin.length < 4} className="rounded-xl bg-[#34347A] px-3 text-xs font-bold text-white disabled:bg-slate-200">Salvar</button></div></section>
              <section className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4"><button onClick={() => setShowNewStudent(true)} className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs font-bold text-slate-700"><UserPlus className="h-4 w-4 text-[#5B5BD6]" /> Iniciar novo aluno</button><button onClick={() => exportLogsAsCSV(choiceLogs)} className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs font-bold text-slate-700"><Download className="h-4 w-4 text-[#5B5BD6]" /> Exportar registros CSV</button><button onClick={() => exportLogsAsJSON(choiceLogs)} className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs font-bold text-slate-700"><Download className="h-4 w-4 text-[#5B5BD6]" /> Exportar registros JSON</button><button onClick={() => setShowClearConfirm(true)} className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs font-bold text-red-500"><Trash2 className="h-4 w-4" /> Reiniciar aplicativo neste dispositivo</button></section>
            </div>
          </div>
        </div>
      )}

      {showNewStudent && <Modal title="Novo aluno" onClose={() => setShowNewStudent(false)}><div className="space-y-3"><input value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="Nome da criança" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs" /><div className="grid grid-cols-2 gap-2"><select value={newAge} onChange={(event) => setNewAge(Number(event.target.value))} className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs">{[5, 6, 7, 8, 9, 10, 11, 12].map((age) => <option key={age} value={age}>{age} anos</option>)}</select><select value={newLanguage} onChange={(event) => setNewLanguage(event.target.value as typeof newLanguage)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs"><option value="ES">Espanhol</option><option value="EN">Inglês</option><option value="PT">Português</option><option value="OUTRO">Outro</option></select></div><button onClick={startNewStudent} disabled={!newName.trim()} className="w-full rounded-xl bg-[#34347A] py-3 text-xs font-extrabold text-white disabled:bg-slate-200">Iniciar sessão</button></div></Modal>}
      {showClearConfirm && <Modal title="Reiniciar aplicativo?" onClose={() => setShowClearConfirm(false)}><p className="text-xs leading-relaxed text-slate-500">Apaga perfil, progresso, favoritos, PIN, conexão e histórico local deste dispositivo. O próximo acesso começará do zero.</p><div className="mt-5 flex gap-2"><button onClick={() => setShowClearConfirm(false)} className="flex-1 rounded-xl bg-slate-100 py-3 text-xs font-bold text-slate-600">Cancelar</button><button onClick={clear} className="flex-1 rounded-xl bg-red-500 py-3 text-xs font-bold text-white">Reiniciar</button></div></Modal>}
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4"><div className="w-full max-w-sm rounded-[28px] bg-white p-5 shadow-xl"><div className="flex items-center justify-between"><h2 className="text-base font-extrabold">{title}</h2><button onClick={onClose} aria-label="Fechar" className="p-1 text-slate-400"><X className="h-4 w-4" /></button></div><div className="mt-4">{children}</div></div></div>;
}
