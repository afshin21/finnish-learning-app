import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Btn, Card, colors, Fi, fonts, Header, Page, ReportButton, SpeakBtn, styles } from '../components/ui';
import type { Lang, Lesson } from '../content/types';
import { track } from '../lib/analytics';
import { buildSession, type Exercise } from '../lib/exercises';
import { t } from '../lib/i18n';
import { playCorrect, playWrong } from '../lib/sfx';
import { speakFi } from '../lib/speech';

export function Practice({
  lesson,
  lang,
  onBack,
  onFinish,
}: {
  lesson: Lesson;
  lang: Lang;
  onBack: () => void;
  onFinish: (correct: number, total: number) => void;
}) {
  const initial = useMemo(() => buildSession(lesson, lang), [lesson, lang]);
  const [queue, setQueue] = useState<Exercise[]>(initial);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [retried, setRetried] = useState<Set<Exercise>>(new Set());
  const [finished, setFinished] = useState(false);

  const ex = queue[idx];

  useEffect(() => {
    if (ex?.kind === 'listen') speakFi(ex.audio);
  }, [ex]);

  if (finished || !ex) {
    return (
      <>
        <Header title={lesson.title[lang]} lang={lang} screen={`done:${lesson.id}`} />
        <Page>
          <Card style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 48 }}>🎉</Text>
            <Text style={styles.h1}>{t(lang, 'lessonDone')}</Text>
            <Text style={styles.body}>
              {correctCount} / {initial.length} {t(lang, 'score')}
            </Text>
            <Text style={styles.muted}>{t(lang, 'addedToReview')}</Text>
          </Card>
          <Btn label={t(lang, 'home')} onPress={() => onFinish(correctCount, initial.length)} />
        </Page>
      </>
    );
  }

  const isOrder = ex.kind === 'order';
  const userAnswer = isOrder ? order.map((i) => ex.tokens[i]).join(' ') : picked;
  const rightAnswer = isOrder ? ex.answer.join(' ') : ex.answer;
  const isCorrect = userAnswer === rightAnswer;
  const canCheck = isOrder ? order.length === ex.tokens.length : picked !== null;

  const check = () => {
    setChecked(true);
    if (isCorrect) playCorrect();
    else playWrong();
    const firstTry = !retried.has(ex);
    if (isCorrect && firstTry) setCorrectCount((n) => n + 1);
    if (!isCorrect && firstTry) {
      // Ask the missed item again at the end of the session.
      setQueue((q) => [...q, ex]);
      setRetried((s) => new Set(s).add(ex));
    }
    track('exercise_answered', { lesson: lesson.id, kind: ex.kind, correct: isCorrect, retry: !firstTry });
    if ('audio' in ex && ex.kind === 'order') speakFi(ex.audio);
  };

  const next = () => {
    setPicked(null);
    setOrder([]);
    setChecked(false);
    if (idx + 1 >= queue.length) setFinished(true);
    else setIdx(idx + 1);
  };

  const progress = Math.min(idx / queue.length, 1);
  const options = isOrder ? [] : ex.options;
  const optionsAreFi = ex.kind !== 'meaning';

  return (
    <>
      <Header title={lesson.title[lang]} onBack={onBack} lang={lang} screen={`practice:${lesson.id}:${ex.kind}`} />
      <View style={{ height: 6, backgroundColor: colors.border }}>
        <View style={{ height: 6, width: `${progress * 100}%`, backgroundColor: colors.primary }} />
      </View>
      <Page>
        <View style={[styles.row, { justifyContent: 'space-between', flexWrap: 'nowrap' }]}>
          <Text style={[styles.muted, { flexShrink: 1 }]}>
            {ex.kind === 'meaning' && t(lang, 'qMeaning')}
            {ex.kind === 'reverse' && t(lang, 'qReverse')}
            {ex.kind === 'listen' && t(lang, 'qListen')}
            {ex.kind === 'gap' && t(lang, 'qGap')}
            {ex.kind === 'order' && t(lang, 'qOrder')}
          </Text>
          <ReportButton
            key={idx}
            lang={lang}
            screen={`practice:${lesson.id}:${ex.kind}`}
            context={reportContext(lesson.id, ex, checked ? userAnswer : null)}
          />
        </View>

        <Card style={{ alignItems: 'center', paddingVertical: 24 }}>
          {ex.kind === 'meaning' && (
            <View style={styles.row}>
              <SpeakBtn text={ex.prompt} />
              <Fi style={styles.h1}>{ex.prompt}</Fi>
            </View>
          )}
          {ex.kind === 'reverse' && <Text style={styles.h1}>{ex.prompt}</Text>}
          {ex.kind === 'listen' && (
            <Pressable onPress={() => speakFi(ex.audio)} style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 56 }}>🔊</Text>
              <Text style={styles.headerLink}>{t(lang, 'playAgain')}</Text>
            </Pressable>
          )}
          {ex.kind === 'gap' && (
            <>
              <Fi style={[styles.h2, { textAlign: 'center' }]}>
                {ex.before}
                <Text style={{ color: colors.primary, fontFamily: fonts.regular }}>{picked ?? '_____'}</Text>
                {ex.after}
              </Fi>
              <Text style={styles.muted}>{ex.hint}</Text>
            </>
          )}
          {ex.kind === 'order' && (
            <>
              <Text style={styles.body}>{ex.hint}</Text>
              <Fi style={[styles.h2, { minHeight: 30, textAlign: 'center', direction: 'ltr' }]}>
                {order.map((i) => ex.tokens[i]).join(' ') || ' '}
              </Fi>
            </>
          )}
        </Card>

        {!isOrder && (
          <View style={{ gap: 10 }}>
            {options.map((o) => {
              const selected = picked === o;
              const showGood = checked && o === rightAnswer;
              const showBad = checked && selected && !isCorrect;
              return (
                <Pressable
                  key={o}
                  disabled={checked}
                  onPress={() => setPicked(o)}
                  style={[
                    styles.card,
                    { paddingVertical: 14 },
                    selected && { borderColor: colors.primary, backgroundColor: colors.primarySoft },
                    showGood && { borderColor: colors.good, backgroundColor: colors.goodSoft },
                    showBad && { borderColor: colors.bad, backgroundColor: colors.badSoft },
                  ]}
                >
                  {optionsAreFi ? (
                    <Fi style={{ fontSize: 17 }}>{o}</Fi>
                  ) : (
                    <Text style={{ fontSize: 17, color: colors.text, fontFamily: fonts.regular }}>{o}</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}

        {isOrder && (
          <>
            <View style={[styles.row, { direction: 'ltr' }]}>
              {ex.tokens.map((tok, i) => {
                const used = order.includes(i);
                return (
                  <Pressable
                    key={i}
                    disabled={used || checked}
                    onPress={() => setOrder([...order, i])}
                    style={[styles.card, { paddingVertical: 10, paddingHorizontal: 14 }, used && { opacity: 0.3 }]}
                  >
                    <Fi style={{ fontSize: 17 }}>{tok}</Fi>
                  </Pressable>
                );
              })}
            </View>
            {!checked && order.length > 0 && (
              <Btn label={t(lang, 'clear')} kind="ghost" onPress={() => setOrder([])} />
            )}
          </>
        )}

        {checked && (
          <Card
            style={{
              backgroundColor: isCorrect ? colors.goodSoft : colors.badSoft,
              borderColor: isCorrect ? colors.good : colors.bad,
              gap: 6,
            }}
          >
            <Text style={[styles.body, { fontWeight: '700', fontFamily: fonts.bold, color: isCorrect ? colors.good : colors.bad }]}>
              {isCorrect ? t(lang, 'correct') : t(lang, 'wrong')}
            </Text>
            {!isCorrect && (optionsAreFi || isOrder ? <Fi style={[styles.body, { fontFamily: fonts.bold, direction: 'ltr', alignSelf: 'flex-start' }]}>{rightAnswer}</Fi> : <Text style={[styles.body, { fontFamily: fonts.bold }]}>{rightAnswer}</Text>)}
            <Explanation ex={ex} lang={lang} isCorrect={isCorrect} picked={picked} />
          </Card>
        )}

        {checked ? (
          <Btn label={t(lang, 'next')} onPress={next} />
        ) : (
          <Btn label={t(lang, 'check')} onPress={check} disabled={!canCheck} />
        )}
      </Page>
    </>
  );
}

/** The extra line(s) under "correct" / "wrong": meaning of the answer and why the pick was wrong. */
function Explanation({ ex, lang, isCorrect, picked }: { ex: Exercise; lang: Lang; isCorrect: boolean; picked: string | null }) {
  const lines: { fi?: string; text: string }[] = [];
  const pickedOther = !isCorrect && picked && 'gloss' in ex ? ex.gloss[picked] : undefined;
  const means = t(lang, 'meaningOf');

  if (ex.kind === 'listen') {
    lines.push({ fi: ex.answer, text: `${means} «${ex.meaning}»` });
    if (pickedOther) lines.push({ fi: picked!, text: `${means} «${pickedOther}»` });
  } else if (!isCorrect && ex.kind === 'meaning') {
    lines.push({ fi: ex.prompt, text: `${means} «${ex.answer}»` });
    if (pickedOther) lines.push({ fi: pickedOther, text: `${means} «${picked}»` });
  } else if (!isCorrect && ex.kind === 'reverse') {
    if (pickedOther) lines.push({ fi: picked!, text: `${means} «${pickedOther}»` });
  } else if (!isCorrect && ex.kind === 'gap') {
    lines.push({ fi: ex.sentence, text: ex.hint });
    if (ex.explain) lines.push({ text: `${t(lang, 'why')}: ${ex.explain}` });
  } else if (!isCorrect && ex.kind === 'order') {
    lines.push({ text: `${t(lang, 'translation')}: ${ex.hint}` });
  }
  if (!lines.length) return null;
  return (
    <View style={{ gap: 4, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
      {lines.map((l, i) => (
        <View key={i} style={[styles.row, { gap: 6 }]}>
          {l.fi && <Fi style={[styles.body, { fontFamily: fonts.bold, direction: 'ltr' }]}>{l.fi}</Fi>}
          <Text style={styles.body}>{l.text}</Text>
        </View>
      ))}
    </View>
  );
}

function reportContext(lessonId: string, ex: Exercise, answered: string | null): Record<string, unknown> {
  const base = { lesson: lessonId, kind: ex.kind, answered };
  switch (ex.kind) {
    case 'meaning':
    case 'reverse':
      return { ...base, prompt: ex.prompt, answer: ex.answer, options: ex.options };
    case 'listen':
      return { ...base, audio: ex.audio, answer: ex.answer, options: ex.options };
    case 'gap':
      return { ...base, ref: ex.lessonRef, sentence: ex.sentence, answer: ex.answer, options: ex.options };
    case 'order':
      return { ...base, sentence: ex.audio, hint: ex.hint };
  }
}
