import { lessonById } from './lessons';
import { scenarioById } from './scenarios';
import type { Translated } from './types';

export type Unit = {
  id: string;
  title: Translated;
  titleFi: string;
  emoji: string;
  lessonIds: string[];
  /** The AI situation that closes the unit. */
  scenarioId?: string;
  comingSoon?: boolean;
};

export type Level = { id: string; title: Translated; cefr: string; units: Unit[] };

export const levels: Level[] = [
  {
    id: 'a1-1',
    cefr: 'A1.1',
    title: { fa: 'سطح A1.1 · شروع از صفر', en: 'Level A1.1 · Starting from zero' },
    units: [
      { id: 'u1', emoji: '👋', titleFi: 'Hei!', title: { fa: 'صداها و سلام', en: 'Sounds and greetings' }, lessonIds: ['u1-hello', 'u1-sounds', 'u1-polite'], scenarioId: 'neighbour' },
      { id: 'u2', emoji: '🙋', titleFi: 'Minä olen…', title: { fa: 'معرفی خود', en: 'Introducing yourself' }, lessonIds: ['u2-name', 'u2-from', 'u2-live'], scenarioId: 'classroom' },
      { id: 'u3', emoji: '🔢', titleFi: 'Numerot', title: { fa: 'عددها و سن', en: 'Numbers and age' }, lessonIds: ['u3-numbers', 'u3-age', 'u3-form'], scenarioId: 'reception' },
      { id: 'u4', emoji: '🛒', titleFi: 'Kaupassa', title: { fa: '«می‌خواهم» و «چنده؟»', en: '"I want" and "how much?"' }, lessonIds: ['a1-02-shop'] },
      { id: 'u5', emoji: '🕒', titleFi: 'Aika', title: { fa: 'ساعت و روزهای هفته', en: 'Time and days' }, lessonIds: [], comingSoon: true },
      { id: 'u6', emoji: '👨‍👩‍👧', titleFi: 'Perhe ja koti', title: { fa: 'خانواده و خانه', en: 'Family and home' }, lessonIds: [], comingSoon: true },
    ],
  },
  {
    id: 'a1-2',
    cefr: 'A1.2',
    title: { fa: 'سطح A1.2 · زندگی روزمره', en: 'Level A1.2 · Everyday life' },
    units: [
      { id: 'u7', emoji: '☕', titleFi: 'Kahvilassa', title: { fa: 'غذا و کافه', en: 'Food and café' }, lessonIds: [], comingSoon: true },
      { id: 'u8', emoji: '🚌', titleFi: 'Liikenne', title: { fa: 'حمل‌ونقل و شهر', en: 'Transport and the city' }, lessonIds: [], comingSoon: true },
      { id: 'u9', emoji: '💊', titleFi: 'Terveys', title: { fa: 'بدن و سلامت', en: 'Body and health' }, lessonIds: ['a1-03-pharmacy'], scenarioId: 'pharmacy' },
      { id: 'u10', emoji: '💼', titleFi: 'Työ ja opiskelu', title: { fa: 'کار و تحصیل', en: 'Work and study' }, lessonIds: [], comingSoon: true },
      { id: 'u11', emoji: '🧥', titleFi: 'Sää ja vaatteet', title: { fa: 'آب‌وهوا و لباس', en: 'Weather and clothes' }, lessonIds: [], comingSoon: true },
      { id: 'u12', emoji: '🎉', titleFi: 'Vapaa-aika', title: { fa: 'اوقات فراغت و جشن‌ها', en: 'Free time and celebrations' }, lessonIds: [], comingSoon: true },
    ],
  },
];

export const allUnits = levels.flatMap((l) => l.units);
export const unitById = (id: string) => allUnits.find((u) => u.id === id);
export const unitOfScenario = (sid: string) => allUnits.find((u) => u.scenarioId === sid);

/** Every Finnish word taught up to and including this unit, for keeping the AI at the learner's level. */
export function vocabUpTo(unitId: string): string[] {
  const out: string[] = [];
  for (const u of allUnits) {
    for (const id of u.lessonIds) lessonById(id)?.words.forEach((w) => out.push(w.fi));
    if (u.id === unitId) break;
  }
  return Array.from(new Set(out));
}

export type Progress = { done: number; total: number };

/** A unit is complete when its lessons are done and its conversation (if any) was held once. */
export function unitProgress(u: Unit, completedLessons: string[], talks: Record<string, number>): Progress {
  const total = u.lessonIds.length + (u.scenarioId && scenarioById(u.scenarioId) ? 1 : 0);
  const done =
    u.lessonIds.filter((id) => completedLessons.includes(id)).length + (u.scenarioId && (talks[u.scenarioId] ?? 0) > 0 ? 1 : 0);
  return { done, total };
}

export function levelProgress(l: Level, completedLessons: string[], talks: Record<string, number>): Progress {
  return l.units
    .filter((u) => !u.comingSoon)
    .map((u) => unitProgress(u, completedLessons, talks))
    .reduce((a, b) => ({ done: a.done + b.done, total: a.total + b.total }), { done: 0, total: 0 });
}
