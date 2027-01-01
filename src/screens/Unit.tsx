import { Pressable, Text, View } from 'react-native';
import { Card, colors, Fi, Header, Page, styles } from '../components/ui';
import type { Unit } from '../content/curriculum';
import { lessonById } from '../content/lessons';
import { scenarioById } from '../content/scenarios';
import type { Lang } from '../content/types';
import type { AppState } from '../lib/store';

const L = {
  lessons: { fa: 'درس‌ها', en: 'Lessons' },
  final: { fa: 'تمرین آخر فصل: موقعیت واقعی با هوش مصنوعی', en: 'End of unit: a real situation with AI' },
  finalLocked: { fa: 'اول درس‌های این فصل را تمام کن تا آماده باشی.', en: 'Finish the lessons first so you are ready.' },
  start: { fa: 'شروع', en: 'Start' },
  next: { fa: 'درس بعدی', en: 'Next lesson' },
  lesson: { fa: 'درس', en: 'Lesson' },
} as const;

export function UnitScreen({
  unit,
  state,
  lang,
  onBack,
  onLesson,
  onScenario,
}: {
  unit: Unit;
  state: AppState;
  lang: Lang;
  onBack: () => void;
  onLesson: (id: string) => void;
  onScenario: (id: string) => void;
}) {
  const lessons = unit.lessonIds.map(lessonById).filter((l) => !!l);
  const nextId = lessons.find((l) => !state.completedLessons.includes(l.id))?.id;
  const allDone = !nextId;
  const scenario = unit.scenarioId ? scenarioById(unit.scenarioId) : undefined;
  const talked = scenario ? (state.talks[scenario.id] ?? 0) > 0 : false;

  return (
    <>
      <Header title={`${unit.emoji} ${unit.title[lang]}`} onBack={onBack} lang={lang} screen={`unit:${unit.id}`} />
      <Page>
        <Fi style={[styles.h1, { textAlign: 'center' }]}>{unit.titleFi}</Fi>
        <Text style={styles.h2}>{L.lessons[lang]}</Text>
        {lessons.map((l, i) => {
          const done = state.completedLessons.includes(l.id);
          const isNext = l.id === nextId;
          return (
            <Pressable key={l.id} onPress={() => onLesson(l.id)}>
              <Card
                style={[
                  done && { borderColor: colors.good },
                  isNext && { borderColor: colors.primary, borderWidth: 2 },
                ]}
              >
                <View style={[styles.row, { justifyContent: 'space-between' }]}>
                  <Text style={styles.muted}>
                    {L.lesson[lang]} {i + 1}
                    {isNext ? ` · ${L.next[lang]}` : ''}
                  </Text>
                  {done && <Text style={[styles.muted, { color: colors.good }]}>✓</Text>}
                </View>
                <Text style={styles.h2}>{l.title[lang]}</Text>
                <Fi style={styles.muted}>{l.titleFi}</Fi>
              </Card>
            </Pressable>
          );
        })}

        {scenario && (
          <Pressable onPress={() => onScenario(scenario.id)}>
            <Card
              style={[
                { backgroundColor: allDone ? colors.primarySoft : colors.card },
                talked ? { borderColor: colors.good } : allDone ? { borderColor: colors.primary, borderWidth: 2 } : null,
              ]}
            >
              <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <Text style={styles.muted}>{L.final[lang]}</Text>
                {talked && <Text style={[styles.muted, { color: colors.good }]}>✓</Text>}
              </View>
              <Text style={styles.h2}>
                {scenario.emoji} {scenario.title[lang]}
              </Text>
              <Fi style={styles.muted}>
                {scenario.titleFi} · {scenario.persona.name}, {scenario.persona.role[lang]}
              </Fi>
              {!allDone && <Text style={styles.muted}>🔒 {L.finalLocked[lang]}</Text>}
            </Card>
          </Pressable>
        )}
      </Page>
    </>
  );
}
