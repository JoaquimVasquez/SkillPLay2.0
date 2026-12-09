import { ChildChoiceLog, ChildProfile } from '../types';
import { getSupabase } from '../lib/supabase';

const STORAGE_KEY = 'skillplay_child_choice_logs_v2';
const PENDING_SYNC_KEY = 'skillplay_pending_sync_queue';
const PENDING_PROGRESS_KEY = 'skillplay_pending_progress_v1';

export const loadStoredChoiceLogs = (): ChildChoiceLog[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const clearChoiceLogs = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PENDING_SYNC_KEY);
    localStorage.removeItem(PENDING_PROGRESS_KEY);
  }
};

export const recordChildChoice = async (
  log: Omit<ChildChoiceLog, 'id' | 'timestamp'>
): Promise<ChildChoiceLog> => {
  const newLog: ChildChoiceLog = {
    ...log,
    id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    timestamp: new Date().toISOString(),
  };

  try {
    const current = loadStoredChoiceLogs();
    const updated = [newLog, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {}

  const supabase = getSupabase();
  if (supabase) {
    try {
      const payload = {
        child_id: newLog.childId || null,
        child_name: newLog.childName,
        story_id: newLog.storyId,
        story_title: newLog.storyTitle,
        scene_title: newLog.sceneTitle,
        choice_text: newLog.choiceText,
        badge_type: newLog.badgeType,
        competency_tag: newLog.competencyTag,
        pedagogical_feedback: newLog.pedagogicalFeedback,
        xp_gained: newLog.xpBonus,
        created_at: newLog.timestamp,
      };

      const { error } = await supabase.from('child_choice_logs').insert([payload]);

      if (error) queueForSync(newLog);
    } catch {
      queueForSync(newLog);
    }
  } else {
    queueForSync(newLog);
  }

  return newLog;
};

const queueForSync = (log: ChildChoiceLog) => {
  try {
    const raw = localStorage.getItem(PENDING_SYNC_KEY);
    const queue: ChildChoiceLog[] = raw ? JSON.parse(raw) : [];
    queue.push(log);
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(queue));
  } catch {}
};

export const getPendingSyncCount = (): number => {
  try {
    const raw = localStorage.getItem(PENDING_SYNC_KEY);
    if (!raw) return 0;
    const queue = JSON.parse(raw);
    return Array.isArray(queue) ? queue.length : 0;
  } catch {
    return 0;
  }
};

export const getPendingProgressCount = (): number => {
  try {
    return localStorage.getItem(PENDING_PROGRESS_KEY) ? 1 : 0;
  } catch {
    return 0;
  }
};

// Sync pending offline logs to Supabase
export const syncPendingLogsToSupabase = async (): Promise<{
  success: boolean;
  syncedCount: number;
  message: string;
}> => {
  const supabase = getSupabase();
  if (!supabase) {
    return {
      success: false,
      syncedCount: 0,
      message: 'Supabase não conectado. Verifique suas credenciais em Configurações.',
    };
  }

  const raw = localStorage.getItem(PENDING_SYNC_KEY);
  if (!raw) {
    return {
      success: true,
      syncedCount: 0,
      message: 'Todos os registros já estão sincronizados!',
    };
  }

  try {
    const queue: ChildChoiceLog[] = JSON.parse(raw);
    if (queue.length === 0) {
      return { success: true, syncedCount: 0, message: 'Nenhum registro pendente de envio.' };
    }

    const payloads = queue.map((log) => ({
      child_id: log.childId || null,
      child_name: log.childName,
      story_id: log.storyId,
      story_title: log.storyTitle,
      scene_title: log.sceneTitle,
      choice_text: log.choiceText,
      badge_type: log.badgeType,
      competency_tag: log.competencyTag,
      pedagogical_feedback: log.pedagogicalFeedback,
      xp_gained: log.xpBonus,
      created_at: log.timestamp,
    }));

    const { error } = await supabase.from('child_choice_logs').insert(payloads);

    if (error) {
      return {
        success: false,
        syncedCount: 0,
        message: `Erro na sincronização: ${error.message}`,
      };
    }

    localStorage.removeItem(PENDING_SYNC_KEY);

    return {
      success: true,
      syncedCount: queue.length,
      message: `${queue.length} registros sincronizados com sucesso na nuvem Supabase!`,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      syncedCount: 0,
      message: `Falha ao processar fila: ${errorMsg}`,
    };
  }
};

const queueProgressForSync = (profile: ChildProfile) => {
  try {
    localStorage.setItem(PENDING_PROGRESS_KEY, JSON.stringify(profile));
  } catch {}
};

const syncProfileNow = async (profile: ChildProfile): Promise<{ success: boolean; message: string }> => {
  const supabase = getSupabase();
  if (!supabase) return { success: false, message: 'Supabase não configurado.' };

  try {
    const { data: child, error: childError } = await supabase
      .from('children')
      .upsert(
        {
          id: profile.id,
          name: profile.name,
          age: profile.age,
          native_language: profile.nativeLanguage || 'ES',
          avatar: profile.avatarId || 'capivara',
        },
        { onConflict: 'id' }
      )
      .select('id')
      .single();

    if (childError || !child) {
      return { success: false, message: childError?.message || 'Não foi possível salvar o perfil.' };
    }

    const { error: progressError } = await supabase
      .from('progress')
      .upsert(
        {
          child_id: child.id,
          xp: profile.xp,
          streak: profile.streakDays,
          completed_stories: profile.storiesCompletedCount,
          communication_score: profile.competencies.comunicacao,
          portuguese_comp_score: profile.competencies.compreensaoPT,
          socialization_score: profile.competencies.convivencia,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'child_id' },
      );
    if (progressError) return { success: false, message: progressError.message };
    return { success: true, message: 'Progresso sincronizado.' };
  } catch (e) {
    return { success: false, message: e instanceof Error ? e.message : 'Falha de rede.' };
  }
};

export const syncProgressToSupabase = async (profile: ChildProfile) => {
  const result = await syncProfileNow(profile);
  if (!result.success) queueProgressForSync(profile);
  return result;
};

export const syncPendingProgressToSupabase = async (): Promise<{
  success: boolean;
  syncedCount: number;
  message: string;
}> => {
  try {
    const raw = localStorage.getItem(PENDING_PROGRESS_KEY);
    if (!raw) return { success: true, syncedCount: 0, message: 'Nenhum progresso pendente.' };
    const profile = JSON.parse(raw) as ChildProfile;
    const result = await syncProfileNow(profile);
    if (!result.success) return { success: false, syncedCount: 0, message: result.message };
    localStorage.removeItem(PENDING_PROGRESS_KEY);
    return { success: true, syncedCount: 1, message: 'Progresso sincronizado.' };
  } catch (error) {
    return {
      success: false,
      syncedCount: 0,
      message: error instanceof Error ? error.message : 'Falha ao ler o progresso pendente.',
    };
  }
};

export const exportLogsAsJSON = (logs: ChildChoiceLog[]) => {
  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(logs, null, 2)
  )}`;
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute(
    'download',
    `skillplay_testes_campo_${new Date().toISOString().slice(0, 10)}.json`
  );
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

export const exportLogsAsCSV = (logs: ChildChoiceLog[]) => {
  const headers = [
    'Data/Hora',
    'Criança',
    'História',
    'Cena',
    'Escolha da Criança',
    'Tipo (Positivo/Hesitante)',
    'Competência',
    'Feedback Pedagógico',
  ];

  const rows = logs.map((l) => [
    `"${new Date(l.timestamp).toLocaleString('pt-BR')}"`,
    `"${l.childName}"`,
    `"${l.storyTitle.replace(/"/g, '""')}"`,
    `"${l.sceneTitle.replace(/"/g, '""')}"`,
    `"${l.choiceText.replace(/"/g, '""')}"`,
    `"${l.badgeType === 'positive' ? 'Positivo' : 'Hesitação/Timidez'}"`,
    `"${l.competencyTag}"`,
    `"${l.pedagogicalFeedback.replace(/"/g, '""')}"`,
  ]);

  const csvContent =
    'data:text/csv;charset=utf-8,\uFEFF' +
    [headers.join(';'), ...rows.map((e) => e.join(';'))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute(
    'download',
    `skillplay_testes_campo_${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  link.remove();
};
