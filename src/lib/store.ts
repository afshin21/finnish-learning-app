import AsyncStorage from '@react-native-async-storage/async-storage';
import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { Lang } from '../content/types';

const KEY = 'fla-state-v1';

export type SrsItem = { wordKey: string; card: Card };

export type AppState = {
  lang: Lang | null;
  userId: string;
  completedLessons: string[];
  srs: Record<string, Card>;
  activeDays: string[];
};

const scheduler = fsrs({ enable_fuzz: true });

const newUserId = () =>
  'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export const initialState = (): AppState => ({
  lang: null,
  userId: newUserId(),
  completedLessons: [],
  srs: {},
  activeDays: [],
});

const reviveCard = (c: Card): Card => ({
  ...c,
  due: new Date(c.due),
  last_review: c.last_review ? new Date(c.last_review) : undefined,
});

export async function loadState(): Promise<AppState> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return initialState();
    const parsed = JSON.parse(raw) as AppState;
    const srs: Record<string, Card> = {};
    for (const [k, c] of Object.entries(parsed.srs ?? {})) srs[k] = reviveCard(c);
    return { ...initialState(), ...parsed, srs };
  } catch {
    return initialState();
  }
}

export async function saveState(s: AppState) {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}

/** Word keys are "<lessonId>/<wordId>". */
export const wordKey = (lessonId: string, wordId: string) => `${lessonId}/${wordId}`;

export function addCards(s: AppState, keys: string[]): AppState {
  const srs = { ...s.srs };
  const now = new Date();
  for (const k of keys) if (!srs[k]) srs[k] = createEmptyCard(now);
  return { ...s, srs };
}

export function dueKeys(s: AppState, now = new Date()): string[] {
  return Object.entries(s.srs)
    .filter(([, c]) => c.due.getTime() <= now.getTime())
    .sort(([, a], [, b]) => a.due.getTime() - b.due.getTime())
    .map(([k]) => k);
}

export function rate(s: AppState, key: string, grade: Grade): AppState {
  const card = s.srs[key];
  if (!card) return s;
  const { card: next } = scheduler.next(card, new Date(), grade);
  return { ...s, srs: { ...s.srs, [key]: next } };
}

export { Rating };

const today = () => new Date().toISOString().slice(0, 10);

export function markActive(s: AppState): AppState {
  const d = today();
  return s.activeDays.includes(d) ? s : { ...s, activeDays: [...s.activeDays, d] };
}

export function streak(s: AppState): number {
  const days = new Set(s.activeDays);
  let n = 0;
  const d = new Date();
  // A streak still counts if today has no activity yet but yesterday does.
  if (!days.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (days.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
