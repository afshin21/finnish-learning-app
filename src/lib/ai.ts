import type { Lang } from '../content/types';

/** Calls the /api/roleplay serverless function (same origin on Vercel). */
const API = process.env.EXPO_PUBLIC_AI_URL ?? '/api/roleplay';

export type Pair = { fi: string; tr: string };

export type ChatReply = {
  reply_fi: string;
  reply_tr: string;
  correction: { has_error: boolean; better_fi: string; better_tr: string; spoken_fi: string; explanation: string };
  suggestions: Pair[];
  new_words: Pair[];
  task_done: boolean;
};

export type SayReply = { formal_fi: string; spoken_fi: string; note: string };

export type Turn = { role: 'user' | 'assistant'; text: string };

export class AiError extends Error {}

async function post<T>(body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  } catch {
    throw new AiError('network');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new AiError(data?.error ?? 'failed');
  return data as T;
}

export const chat = (args: {
  lang: Lang;
  persona: { name: string; brief: string; opening: string };
  task: string;
  weakWords: string[];
  vocab?: string[];
  history: Turn[];
}) => post<ChatReply>({ mode: 'chat', ...args });

export const howToSay = (lang: Lang, text: string) => post<SayReply>({ mode: 'say', lang, text });
