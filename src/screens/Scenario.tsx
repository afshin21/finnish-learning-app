import { Pressable, Text, View } from 'react-native';
import { Btn, Card, colors, Fi, Header, Page, styles } from '../components/ui';
import { lessonById } from '../content/lessons';
import type { Scenario } from '../content/scenarios';
import type { Lang } from '../content/types';
import type { AppState } from '../lib/store';

const L = {
  step1: { fa: 'درس کوتاه', en: 'Short lesson' },
  step1Body: { fa: 'لغت‌ها و جمله‌های این موقعیت را یاد بگیر.', en: 'Learn the words and sentences for this situation.' },
  step2: { fa: '🤖 گفت‌وگو با هوش مصنوعی', en: '🤖 Talk with AI' },
  step2Body: {
    fa: 'با {name} ({role}) حرف بزن. با صدا یا تایپ جواب بده. اشتباه‌هایت خودکار به مرور اضافه می‌شوند.',
    en: 'Talk with {name} ({role}). Answer by voice or typing. Your mistakes go to your review automatically.',
  },
  yourTask: { fa: 'کار تو:', en: 'Your task:' },
  step3: { fa: '🌍 مأموریت در دنیای واقعی', en: '🌍 Real-world mission' },
  step3Body: { fa: 'یکی را انتخاب کن و وقتی انجامش دادی علامت بزن.', en: 'Pick one and tick it when you have done it.' },
  openLesson: { fa: 'شروع درس', en: 'Start lesson' },
  talk: { fa: 'شروع گفت‌وگو', en: 'Start conversation' },
  talkAgain: { fa: 'گفت‌وگوی دوباره', en: 'Talk again' },
  returning: {
    fa: '{name} یادش هست دفعه‌ی قبل با چه کلمه‌هایی مشکل داشتی و دوباره محکت می‌زند.',
    en: '{name} remembers which words you struggled with last time and will test you again.',
  },
  done: { fa: 'تمام‌شده', en: 'Done' },
  easy: { fa: 'آسان', en: 'Easy' },
  medium: { fa: 'متوسط', en: 'Medium' },
  hard: { fa: 'سخت', en: 'Hard' },
} as const;

export function ScenarioScreen({
  scenario,
  state,
  lang,
  onBack,
  onLesson,
  onTalk,
  onMission,
}: {
  scenario: Scenario;
  state: AppState;
  lang: Lang;
  onBack: () => void;
  onLesson: () => void;
  onTalk: () => void;
  onMission: (level: string) => void;
}) {
  const lesson = scenario.lessonId ? lessonById(scenario.lessonId) : undefined;
  const lessonDone = !!scenario.lessonId && state.completedLessons.includes(scenario.lessonId);
  const talks = state.talks[scenario.id] ?? 0;
  const fill = (s: string) => s.replace('{name}', scenario.persona.name).replace('{role}', scenario.persona.role[lang]);

  return (
    <>
      <Header title={`${scenario.emoji} ${scenario.title[lang]}`} onBack={onBack} lang={lang} screen={`scenario:${scenario.id}`} />
      <Page>
        <Fi style={[styles.h1, { textAlign: 'center' }]}>{scenario.titleFi}</Fi>

        {lesson && (
        <Card style={lessonDone ? { borderColor: colors.good } : undefined}>
          <View style={[styles.row, { justifyContent: 'space-between' }]}>
            <Text style={styles.h2}>{L.step1[lang]}</Text>
            {lessonDone && <Text style={[styles.muted, { color: colors.good }]}>✓ {L.done[lang]}</Text>}
          </View>
          <Text style={styles.body}>{L.step1Body[lang]}</Text>
          <Btn label={L.openLesson[lang]} kind={lessonDone ? 'secondary' : 'primary'} onPress={onLesson} />
        </Card>
        )}

        <Card style={talks > 0 ? { borderColor: colors.good } : undefined}>
          <View style={[styles.row, { justifyContent: 'space-between' }]}>
            <Text style={styles.h2}>{L.step2[lang]}</Text>
            {talks > 0 && <Text style={[styles.muted, { color: colors.good }]}>✓ ×{talks}</Text>}
          </View>
          <Text style={styles.body}>{fill(L.step2Body[lang])}</Text>
          <Text style={[styles.body, { fontWeight: '600' }]}>
            {L.yourTask[lang]} <Text style={{ fontWeight: '400' }}>{scenario.task[lang]}</Text>
          </Text>
          {(state.weakWords[scenario.id]?.length ?? 0) > 0 && <Text style={styles.muted}>🧠 {fill(L.returning[lang])}</Text>}
          <Btn label={talks > 0 ? L.talkAgain[lang] : L.talk[lang]} kind={!lesson || lessonDone || talks > 0 ? 'primary' : 'secondary'} onPress={onTalk} />
        </Card>

        <Card>
          <Text style={styles.h2}>{L.step3[lang]}</Text>
          <Text style={styles.body}>{L.step3Body[lang]}</Text>
          {scenario.missions.map((m) => {
            const key = `${scenario.id}/${m.level}`;
            const done = state.missionsDone.includes(key);
            return (
              <Pressable key={m.level} onPress={() => !done && onMission(m.level)}>
                <View style={[styles.row, { paddingVertical: 6, flexWrap: 'nowrap' }]}>
                  <Text style={{ fontSize: 22 }}>{done ? '✅' : '⬜'}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.muted}>{L[m.level][lang]}</Text>
                    <Text style={[styles.body, done && { color: colors.muted, textDecorationLine: 'line-through' }]}>{m.text[lang]}</Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </Card>
      </Page>
    </>
  );
}
