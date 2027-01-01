// Maintenance: dump the lessons currently in the app to content/lessons.csv
// (same layout as the `lessons` tab of the Google Sheet).
import { writeFileSync } from 'node:fs';
import { allLessons } from '../src/content/lessons';
import { allUnits } from '../src/content/curriculum';
import { HEADER, toCsv } from './lessons-csv.mjs';

const rows: string[][] = [HEADER];
for (const l of allLessons) {
  const unit = allUnits.find((u) => u.lessonIds.includes(l.id));
  const r = (kind: string, item = '', fi = '', fa = '', en = '', spoken = '', extra = '') =>
    rows.push([l.id, kind, item, fi, fa, en, spoken, extra]);
  r('lesson', l.level, l.titleFi, l.title.fa, l.title.en, '', unit?.id ?? '');
  r('goal', '', '', l.goal.fa, l.goal.en);
  for (const w of l.words) r('word', w.id, w.fi, w.tr.fa, w.tr.en, '', w.pos ?? '');
  for (const s of l.sentences) r('sentence', s.id, s.fi, s.tr.fa, s.tr.en, s.spoken ?? '');
  l.grammar.forEach((g, i) => {
    const id = `g${i + 1}`;
    r('grammar', id, '', g.title.fa, g.title.en);
    r('grammar_body', id, '', g.body.fa, g.body.en);
    for (const t of g.table ?? []) r('grammar_row', id, t.fi, t.tr.fa, t.tr.en);
  });
  for (const g of l.gaps) r('gap', g.sentenceId, g.answer, g.explain?.fa ?? '', g.explain?.en ?? '', '', g.distractors.join('|'));
}
writeFileSync(new URL('../content/lessons.csv', import.meta.url), toCsv(rows));
console.log(`${rows.length - 1} rows, ${allLessons.length} lessons`);
