import { Pressable, Text, View } from 'react-native';
import { Btn, Card, colors, Fi, Header, Page, styles } from '../components/ui';
import { lessons } from '../content/lessons';
import { scenarios } from '../content/scenarios';
import type { Lang } from '../content/types';
import { t } from '../lib/i18n';
import { dueKeys, streak, type AppState } from '../lib/store';

export function Home({
  state,
  onOpenLesson,
  onReview,
  onSetLang,
  onOpenScenario,
}: {
  state: AppState;
  onOpenLesson: (id: string) => void;
  onReview: () => void;
  onSetLang: (l: Lang) => void;
  onOpenScenario: (id: string) => void;
}) {
  const lang = state.lang ?? 'fa';
  const due = dueKeys(state).length;
  const days = streak(state);

  return (
    <>
      <Header title={t(lang, 'appName')} lang={lang} screen="home" />
      <Page>
        <View style={[styles.row, { justifyContent: 'space-between' }]}>
          <Text style={styles.muted}>
            {t(lang, 'pilot')} · 🔥 {days} {t(lang, 'streak')}
          </Text>
          <Pressable onPress={() => onSetLang(lang === 'fa' ? 'en' : 'fa')} hitSlop={8}>
            <Text style={styles.headerLink}>{lang === 'fa' ? 'English' : 'فارسی'}</Text>
          </Pressable>
        </View>

        <Card>
          <Text style={styles.h2}>{t(lang, 'review')}</Text>
          <Text style={styles.body}>
            {due > 0 ? `${due} ${t(lang, 'reviewDue')}` : t(lang, 'noReview')}
          </Text>
          {due > 0 && <Btn label={t(lang, 'startReview')} onPress={onReview} />}
        </Card>

        <Text style={styles.h2}>{lang === 'fa' ? '🇫🇮 شبیه‌ساز زندگی در فنلاند' : '🇫🇮 Life-in-Finland simulator'}</Text>
        {scenarios.map((sc) => (
          <Pressable key={sc.id} onPress={() => onOpenScenario(sc.id)}>
            <Card style={{ borderColor: colors.primary, borderWidth: 2 }}>
              <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <Text style={styles.muted}>A1 · {lang === 'fa' ? 'درس + گفت‌وگو با هوش مصنوعی + مأموریت' : 'lesson + AI conversation + mission'}</Text>
                {(state.talks[sc.id] ?? 0) > 0 && <Text style={[styles.muted, { color: colors.good }]}>✓</Text>}
              </View>
              <Text style={styles.h2}>
                {sc.emoji} {sc.title[lang]}
              </Text>
              <Fi style={styles.muted}>
                {sc.titleFi} · {sc.persona.name}, {sc.persona.role[lang]}
              </Fi>
            </Card>
          </Pressable>
        ))}

        <Text style={styles.h2}>{t(lang, 'lessons')}</Text>
        {lessons.filter((l) => !scenarios.some((sc) => sc.lessonId === l.id)).map((l, i) => {
          const done = state.completedLessons.includes(l.id);
          return (
            <Pressable key={l.id} onPress={() => onOpenLesson(l.id)}>
              <Card style={done ? { borderColor: colors.good } : undefined}>
                <View style={[styles.row, { justifyContent: 'space-between' }]}>
                  <Text style={styles.muted}>
                    {l.level} · {i + 1}
                  </Text>
                  {done && <Text style={[styles.muted, { color: colors.good }]}>✓ {t(lang, 'completed')}</Text>}
                </View>
                <Text style={styles.h2}>{l.title[lang]}</Text>
                <Fi style={styles.muted}>{l.titleFi}</Fi>
              </Card>
            </Pressable>
          );
        })}
      </Page>
    </>
  );
}
