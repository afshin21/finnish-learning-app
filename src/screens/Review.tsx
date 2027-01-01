import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import type { Grade } from 'ts-fsrs';
import { Btn, Card, colors, Fi, Header, Page, SpeakBtn, styles } from '../components/ui';
import { lessonById } from '../content/lessons';
import type { Lang } from '../content/types';
import { track } from '../lib/analytics';
import { t } from '../lib/i18n';
import { dueKeys, Rating, type AppState } from '../lib/store';

const findCard = (state: AppState, key: string, lang: Lang): { fi: string; tr: string } | undefined => {
  const custom = state.customCards[key];
  if (custom) return custom;
  const [lessonId, wordId] = key.split('/');
  const w = lessonById(lessonId)?.words.find((x) => x.id === wordId);
  return w ? { fi: w.fi, tr: w.tr[lang] } : undefined;
};

export function Review({
  state,
  lang,
  onRate,
  onBack,
}: {
  state: AppState;
  lang: Lang;
  onRate: (key: string, grade: Grade) => void;
  onBack: () => void;
}) {
  // Freeze the list of cards when the session starts.
  const keys = useMemo(() => dueKeys(state).filter((k) => findCard(state, k, lang)).slice(0, 20), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);

  const key = keys[i];
  const word = key ? findCard(state, key, lang) : undefined;

  if (!key || !word) {
    return (
      <>
        <Header title={t(lang, 'review')} onBack={onBack} lang={lang} screen="review:done" />
        <Page>
          <Card style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 48 }}>✅</Text>
            <Text style={styles.h2}>{t(lang, 'done')}</Text>
          </Card>
          <Btn label={t(lang, 'home')} onPress={onBack} />
        </Page>
      </>
    );
  }

  const rate = (g: Grade) => {
    onRate(key, g);
    track('review_rated', { grade: g });
    setShown(false);
    setI(i + 1);
  };

  return (
    <>
      <Header title={`${t(lang, 'review')} ${i + 1}/${keys.length}`} onBack={onBack} lang={lang} screen="review" />
      <Page>
        <Card style={{ alignItems: 'center', paddingVertical: 32, gap: 16 }}>
          <View style={styles.row}>
            <SpeakBtn text={word.fi} />
            <Fi style={styles.h1}>{word.fi}</Fi>
          </View>
          {shown && <Text style={[styles.h2, { color: colors.muted }]}>{word.tr}</Text>}
        </Card>
        {!shown ? (
          <Btn label={t(lang, 'showAnswer')} onPress={() => setShown(true)} />
        ) : (
          <View style={[styles.row, { justifyContent: 'space-between' }]}>
            <Btn label={t(lang, 'again')} kind="secondary" onPress={() => rate(Rating.Again)} style={{ flex: 1 }} />
            <Btn label={t(lang, 'hard')} kind="secondary" onPress={() => rate(Rating.Hard)} style={{ flex: 1 }} />
            <Btn label={t(lang, 'good')} onPress={() => rate(Rating.Good)} style={{ flex: 1 }} />
            <Btn label={t(lang, 'easy')} kind="secondary" onPress={() => rate(Rating.Easy)} style={{ flex: 1 }} />
          </View>
        )}
      </Page>
    </>
  );
}
