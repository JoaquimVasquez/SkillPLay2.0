import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Retrieve credentials either from local user settings or .env
export const getSupabaseConfig = () => {
  let url = '';
  let key = '';

  if (typeof window !== 'undefined') {
    url = localStorage.getItem('skillplay_supabase_url') || '';
    key = localStorage.getItem('skillplay_supabase_anon_key') || '';
  }

  if (!url) {
    url = (import.meta.env.VITE_SUPABASE_URL as string) || '';
  }
  if (!key) {
    key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || '';
  }

  // Normalize URL (strip trailing /rest/v1 or trailing slash)
  url = url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');

  return {
    url,
    key: key.trim(),
  };
};

export const saveSupabaseConfig = (rawUrl: string, rawKey: string) => {
  if (typeof window !== 'undefined') {
    const cleanUrl = rawUrl.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
    localStorage.setItem('skillplay_supabase_url', cleanUrl);
    localStorage.setItem('skillplay_supabase_anon_key', rawKey.trim());
    cachedClient = null; // Invalidate cached client
  }
};

export const clearSupabaseConfig = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('skillplay_supabase_url');
    localStorage.removeItem('skillplay_supabase_anon_key');
    cachedClient = null;
  }
};

let cachedClient: SupabaseClient | null = null;

export const getSupabase = (): SupabaseClient | null => {
  const { url, key } = getSupabaseConfig();

  const isValidUrl =
    url &&
    typeof url === 'string' &&
    url.startsWith('https://') &&
    url.includes('.supabase.co') &&
    !url.includes('YOUR_PROJECT') &&
    !url.includes('placeholder');

  const isValidKey = key && key.length > 20 && !key.includes('your_supabase_anon_key');

  if (!isValidUrl || !isValidKey) {
    return null;
  }

  if (!cachedClient) {
    try {
      cachedClient = createClient(url, key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      });
    } catch {
      return null;
    }
  }

  return cachedClient;
};

// Live test of Supabase connection and schema verification
export const testSupabaseConnection = async (): Promise<{
  ok: boolean;
  status: 'connected' | 'unreachable' | 'unconfigured' | 'tables_missing' | 'schema_mismatch';
  message: string;
  tablesVerified?: string[];
}> => {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) {
    return {
      ok: false,
      status: 'unconfigured',
      message: 'Supabase não configurado. Insira a URL e a Anon Key para sincronização em nuvem.',
    };
  }

  const client = getSupabase();
  if (!client) {
    return {
      ok: false,
      status: 'unconfigured',
      message: 'URL ou Anon Key do Supabase com formato inválido.',
    };
  }

  try {
    const requiredTables = [
      { table: 'children', columns: 'id,name,age,native_language,avatar' },
      { table: 'progress', columns: 'child_id,xp,streak,completed_stories,communication_score,portuguese_comp_score,socialization_score' },
      { table: 'child_choice_logs', columns: 'child_id,child_name,story_id,scene_title,xp_gained' },
    ];
    for (const requirement of requiredTables) {
      const { error } = await client
        .from(requirement.table)
        .select(requirement.columns)
        .limit(1);

      if (error) {
        if (error.code === '42P01' || error.code === 'PGRST205' || error.message?.includes('schema cache')) {
          return {
            ok: false,
            status: 'tables_missing',
            message: `Conectado ao Supabase, mas a tabela ${requirement.table} ainda precisa ser criada.`,
          };
        }
        if (error.code === '42703' || error.message?.includes('column')) {
          return {
            ok: false,
            status: 'schema_mismatch',
            message: `A tabela ${requirement.table} não possui todas as colunas esperadas pelo app.`,
          };
        }
        return {
          ok: false,
          status: 'unreachable',
          message: `Falha ao consultar ${requirement.table}: ${error.message}`,
        };
      }
    }

    return {
      ok: true,
      status: 'connected',
      message: 'Conexão ativa com o Supabase e tabelas prontas para sincronização.',
      tablesVerified: requiredTables.map((requirement) => requirement.table),
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      status: 'unreachable',
      message: `Não foi possível alcançar o servidor Supabase: ${errorMsg}`,
    };
  }
};
