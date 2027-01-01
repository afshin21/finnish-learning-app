import type { Lang, Lesson } from '../content/types';

/** `gloss` maps every option to its counterpart (Finnish <-> translation), used to explain wrong picks. */
export type Exercise =
  | { kind: 'meaning'; prompt: string; options: string[]; answer: string; wordId: string; gloss: Record<string, string> }
  | { kind: 'reverse'; prompt: string; options: string[]; answer: string; wordId: string; gloss: Record<string, string> }
  | { kind: 'listen'; audio: string; options: string[]; answer: string; wordId: string; meaning: string; gloss: Record<string, string> }
  | { kind: 'gap'; before: string; after: string; hint: string; options: string[]; answer: string; sentence: string; explain?: string; lessonRef: string }
  | { kind: 'order'; hint: string; tokens: string[]; answer: string[]; audio: string };

export const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const pickOthers = <T,>(pool: T[], exclude: T, n: number) =>
  shuffle(pool.filter((x) => x !== exclude)).slice(0, n);

const tokenize = (s: string) => s.split(/\s+/).filter(Boolean);

/** Builds a mixed practice session of about 12 exercises for one lesson. */
export function buildSession(lesson: Lesson, lang: Lang): Exercise[] {
  const words = shuffle(lesson.words);
  const allTr = lesson.words.map((w) => w.tr[lang]);
  const allFi = lesson.words.map((w) => w.fi);
  const out: Exercise[] = [];
  const fiToTr: Record<string, string> = Object.fromEntries(lesson.words.map((w) => [w.fi, w.tr[lang]]));
  const trToFi: Record<string, string> = Object.fromEntries(lesson.words.map((w) => [w.tr[lang], w.fi]));

  words.slice(0, 4).forEach((w) =>
    out.push({
      kind: 'meaning',
      prompt: w.fi,
      answer: w.tr[lang],
      options: shuffle([w.tr[lang], ...pickOthers(allTr, w.tr[lang], 3)]),
      wordId: w.id,
      gloss: trToFi,
    }),
  );
  words.slice(4, 7).forEach((w) =>
    out.push({
      kind: 'reverse',
      prompt: w.tr[lang],
      answer: w.fi,
      options: shuffle([w.fi, ...pickOthers(allFi, w.fi, 3)]),
      wordId: w.id,
      gloss: fiToTr,
    }),
  );
  words.slice(7, 9).forEach((w) =>
    out.push({
      kind: 'listen',
      audio: w.fi,
      answer: w.fi,
      options: shuffle([w.fi, ...pickOthers(allFi, w.fi, 3)]),
      wordId: w.id,
      meaning: w.tr[lang],
      gloss: fiToTr,
    }),
  );

  for (const g of lesson.gaps.slice(0, 2)) {
    const s = lesson.sentences.find((x) => x.id === g.sentenceId);
    if (!s) continue;
    const i = s.fi.indexOf(g.answer);
    if (i < 0) continue;
    out.push({
      kind: 'gap',
      before: s.fi.slice(0, i),
      after: s.fi.slice(i + g.answer.length),
      hint: s.tr[lang],
      answer: g.answer,
      options: shuffle([g.answer, ...g.distractors]),
      sentence: s.fi,
      explain: g.explain?.[lang] || undefined,
      lessonRef: `${lesson.id}/${g.sentenceId}`,
    });
  }

  const orderable = shuffle(lesson.sentences.filter((s) => tokenize(s.fi).length >= 3)).slice(0, 2);
  for (const s of orderable) {
    const answer = tokenize(s.fi);
    let tokens = shuffle(answer);
    if (tokens.join(' ') === answer.join(' ')) tokens = [...answer].reverse();
    out.push({ kind: 'order', hint: s.tr[lang], tokens, answer, audio: s.fi });
  }

  return shuffle(out);
}
