import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

/**
 * Accounts use Supabase Auth. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY
 * (Vercel env vars) to turn them on. Without them the app works as before, offline, and the
 * account step is skipped. Phone sign-in needs an SMS provider in Supabase, so it is shown only
 * when EXPO_PUBLIC_AUTH_PHONE=1. Google needs the Google provider enabled in Supabase.
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const authEnabled = !!(url && key);
export const phoneEnabled = authEnabled && process.env.EXPO_PUBLIC_AUTH_PHONE === '1';
export const googleEnabled = authEnabled && process.env.EXPO_PUBLIC_AUTH_GOOGLE !== '0' && Platform.OS === 'web';

export const supabase: SupabaseClient | null = authEnabled
  ? createClient(url!, key!, {
      auth: {
        storage: AsyncStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: Platform.OS === 'web',
        flowType: 'pkce',
      },
    })
  : null;

type Result = { error?: string };
const err = (e: { message: string } | null): Result => (e ? { error: e.message } : {});

export async function sendEmailCode(email: string): Promise<Result> {
  if (!supabase) return { error: 'disabled' };
  const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: true } });
  return err(error);
}

export async function verifyEmailCode(email: string, token: string): Promise<Result> {
  if (!supabase) return { error: 'disabled' };
  const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: token.trim(), type: 'email' });
  return err(error);
}

/** Phone numbers in international form, e.g. +358401234567. */
export async function sendPhoneCode(phone: string): Promise<Result> {
  if (!supabase) return { error: 'disabled' };
  const { error } = await supabase.auth.signInWithOtp({ phone: phone.replace(/[\s-]/g, '') });
  return err(error);
}

export async function verifyPhoneCode(phone: string, token: string): Promise<Result> {
  if (!supabase) return { error: 'disabled' };
  const { error } = await supabase.auth.verifyOtp({ phone: phone.replace(/[\s-]/g, ''), token: token.trim(), type: 'sms' });
  return err(error);
}

/** Web only for now: redirects to Google and back; the session is picked up from the URL. */
export async function signInWithGoogle(): Promise<Result> {
  if (!supabase) return { error: 'disabled' };
  const redirectTo = typeof window !== 'undefined' ? window.location.origin : undefined;
  const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
  return err(error);
}

export async function signOut() {
  await supabase?.auth.signOut();
}

export async function currentSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export function onAuthChange(fn: (s: Session | null) => void): () => void {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_e, s) => fn(s));
  return () => data.subscription.unsubscribe();
}

/** Progress backup: one row per learner in table `learners` (see supabase/schema.sql). */
export async function pushState(userId: string, state: unknown, profile: unknown) {
  if (!supabase) return;
  await supabase.from('learners').upsert({ id: userId, state, profile, updated_at: new Date().toISOString() });
}

export async function pullState<T>(userId: string): Promise<T | null> {
  if (!supabase) return null;
  const { data } = await supabase.from('learners').select('state').eq('id', userId).maybeSingle();
  return (data?.state as T) ?? null;
}
