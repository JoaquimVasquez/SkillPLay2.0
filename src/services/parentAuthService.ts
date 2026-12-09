import { getSupabase } from '../lib/supabase';

const unavailable = 'A conexão com o Supabase não está configurada neste dispositivo.';

export const signInParent = async (email: string, password: string) => {
  const client = getSupabase();
  if (!client) return { ok: false, message: unavailable };

  const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
  return error ? { ok: false, message: error.message } : { ok: true, message: 'Acesso confirmado.' };
};

export const signUpParent = async (email: string, password: string) => {
  const client = getSupabase();
  if (!client) return { ok: false, message: unavailable };

  const { data, error } = await client.auth.signUp({
    email: email.trim(),
    password,
    options: { emailRedirectTo: window.location.origin },
  });
  if (error) return { ok: false, message: error.message };
  if (!data.session) return { ok: true, needsConfirmation: true, message: 'Conta criada. Confirme o e-mail antes de entrar.' };
  return { ok: true, message: 'Conta criada e acesso confirmado.' };
};

export const signOutParent = async () => {
  const client = getSupabase();
  if (client) await client.auth.signOut();
};
