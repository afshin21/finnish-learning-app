import { Text, View } from 'react-native';
import { Btn, Card, colors, Fi, Header, Page, SpeakBtn, styles } from '../components/ui';
import type { Lang, Lesson } from '../content/types';
import { t } from '../lib/i18n';

export function LessonIntro({
  lesson,
  lang,
  onBack,
  onStart,
}: {
  lesson: Lesson;
  lang: Lang;
  onBack: () => void;
  onStart: () => void;
}) {
  return (
    <>
      <Header title={lesson.title[lang]} onBack={onBack} lang={lang} screen={`lesson:${lesson.id}`} />
      <Page>
        <Card style={{ backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }}>
          <Text style={styles.muted}>{t(lang, 'goal')}</Text>
          <Text style={styles.body}>{lesson.goal[lang]}</Text>
        </Card>

        <Text style={styles.h2}>{t(lang, 'words')}</Text>
        <Card>
          {lesson.words.map((w) => (
            <View key={w.id} style={[styles.row, { justifyContent: 'space-between' }]}>
              <View style={styles.row}>
                <SpeakBtn text={w.fi} size={18} />
                <Fi style={{ fontSize: 17, fontWeight: '600' }}>{w.fi}</Fi>
              </View>
              <Text style={styles.body}>{w.tr[lang]}</Text>
            </View>
          ))}
        </Card>

        <Text style={styles.h2}>{t(lang, 'grammar')}</Text>
        {lesson.grammar.map((g, i) => (
          <Card key={i}>
            <Text style={[styles.body, { fontWeight: '700' }]}>{g.title[lang]}</Text>
            <Text style={styles.body}>{g.body[lang]}</Text>
            {g.table?.map((row) => (
              <View key={row.fi} style={[styles.row, { justifyContent: 'space-between' }]}>
                <View style={styles.row}>
                  <SpeakBtn text={row.fi} size={16} />
                  <Fi style={{ fontSize: 16, fontWeight: '600' }}>{row.fi}</Fi>
                </View>
                <Text style={styles.muted}>{row.tr[lang]}</Text>
              </View>
            ))}
          </Card>
        ))}

        <Text style={styles.h2}>{t(lang, 'sentences')}</Text>
        <Card>
          {lesson.sentences.map((s) => (
            <View key={s.id} style={{ gap: 2, paddingVertical: 4 }}>
              <View style={styles.row}>
                <SpeakBtn text={s.fi} size={18} />
                <Fi style={{ fontSize: 17, fontWeight: '600', flexShrink: 1 }}>{s.fi}</Fi>
              </View>
              <Text style={styles.muted}>{s.tr[lang]}</Text>
              {s.spoken && (
                <Text style={[styles.muted, { fontStyle: 'italic' }]}>
                  {t(lang, 'spoken')}: <Fi style={{ color: colors.muted }}>{s.spoken}</Fi>
                </Text>
              )}
            </View>
          ))}
        </Card>

        <Btn label={t(lang, 'startPractice')} onPress={onStart} />
      </Page>
    </>
  );
}
