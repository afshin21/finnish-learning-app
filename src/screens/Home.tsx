import { Pressable, Text, View } from 'react-native';
import { Btn, Card, colors, Fi, Header, Page, styles } from '../components/ui';
import { levelProgress, levels, unitProgress, type Unit } from '../content/curriculum';
import type { Lang } from '../content/types';
import { t } from '../lib/i18n';
import { dueKeys, streak, wordStats, type AppState } from '../lib/store';

const L = {
  seen: { fa: 'لغت دیده‌شده', en: 'words seen' },
  learned: { fa: 'لغت تثبیت‌شده', en: 'words learned' },
  missions: { fa: 'مأموریت انجام‌شده', en: 'missions done' },
  toNext: { fa: 'از این سطح', en: 'of this level' },
  locked: { fa: 'فصل قبل را تمام کن', en: 'Finish the previous unit' },
  skip: { fa: 'این فصل را بلدم، باز کن', en: 'I know this, unlock it' },
  soon: { fa: 'به‌زودی', en: 'Coming soon' },
  continue: { fa: 'ادامه', en: 'Continue' },
  save: { fa: 'حسابت را بساز تا پیشرفتت ذخیره شود', en: 'Create an account to save your progress' },
  goal: { fa: 'هدف روزانه', en: 'Daily goal' },
  min: { fa: 'دقیقه', en: 'min' },
  learnedHint: {
    fa: 'لغتی «تثبیت‌شده» است که مرور نشان بدهد دست‌کم سه هفته در یادت می‌ماند.',
    en: 'A word counts as learned once your reviews show you will remember it for at least three weeks.',
  },
} as const;

export function Home({
  state,
  onOpenUnit,
  onReview,
  onSetLang,
  onUnlock,
  onAccount,
}: {
  state: AppState;
  onOpenUnit: (id: string) => void;
  onReview: () => void;
  onSetLang: (l: Lang) => void;
  onUnlock: (id: string) => void;
  onAccount?: () => void;
}) {
  const lang = state.lang ?? 'fa';
  const due = dueKeys(state).length;
  const days = streak(state);
  const words = wordStats(state);

  // A unit is open when the previous real unit is complete, or the learner unlocked it.
  const openUnits = new Set<string>();
  let prevComplete = true;
  const current: { id?: string } = {};
  for (const lvl of levels)
    for (const u of lvl.units) {
      if (u.comingSoon) continue;
      const p = unitProgress(u, state.completedLessons, state.talks);
      const complete = p.total > 0 && p.done >= p.total;
      const open = prevComplete || state.unlockedUnits.includes(u.id);
      if (open) openUnits.add(u.id);
      if (open && !complete && !current.id) current.id = u.id;
      prevComplete = complete;
    }

  const unitCard = (u: Unit) => {
    const p = unitProgress(u, state.completedLessons, state.talks);
    const open = openUnits.has(u.id);
    const complete = p.total > 0 && p.done >= p.total;
    const isCurrent = u.id === current.id;
    return (
      <Pressable key={u.id} disabled={u.comingSoon || !open} onPress={() => onOpenUnit(u.id)}>
        <Card
          style={[
            (u.comingSoon || !open) && { opacity: 0.55 },
            complete && { borderColor: colors.good },
            isCurrent && { borderColor: colors.primary, borderWidth: 2 },
          ]}
        >
          <View style={[styles.row, { justifyContent: 'space-between', flexWrap: 'nowrap' }]}>
            <View style={[styles.row, { flexShrink: 1, flexWrap: 'nowrap' }]}>
              <Text style={{ fontSize: 28 }}>{u.comingSoon ? '⏳' : !open ? '🔒' : u.emoji}</Text>
              <View style={{ flexShrink: 1 }}>
                <Text style={styles.h2}>{u.title[lang]}</Text>
                <Fi style={styles.muted}>{u.titleFi}</Fi>
              </View>
            </View>
            <Text style={[styles.muted, complete && { color: colors.good }]}>
              {u.comingSoon ? L.soon[lang] : complete ? '✓' : `${p.done}/${p.total}`}
            </Text>
          </View>
          {!u.comingSoon && open && !complete && p.total > 0 && (
            <View style={bar}>
              <View style={[barFill, { width: `${Math.round((p.done / p.total) * 100)}%` }]} />
            </View>
          )}
          {isCurrent && <Btn label={L.continue[lang]} onPress={() => onOpenUnit(u.id)} />}
          {!u.comingSoon && !open && (
            <Pressable onPress={() => onUnlock(u.id)} hitSlop={6}>
              <Text style={[styles.muted, { color: colors.primary }]}>
                {L.locked[lang]} · {L.skip[lang]}
              </Text>
            </Pressable>
          )}
        </Card>
      </Pressable>
    );
  };

  return (
    <>
      <Header title={t(lang, 'appName')} lang={lang} screen="home" />
      <Page>
        <View style={[styles.row, { justifyContent: 'space-between' }]}>
          <Text style={styles.muted}>
            {t(lang, 'pilot')} · 🔥 {days} {t(lang, 'streak')}
            {state.profile ? ` · 🎯 ${L.goal[lang]} ${state.profile.dailyMinutes.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en')} ${L.min[lang]}` : ''}
          </Text>
          <Pressable onPress={() => onSetLang(lang === 'fa' ? 'en' : 'fa')} hitSlop={8}>
            <Text style={styles.headerLink}>{lang === 'fa' ? 'English' : 'فارسی'}</Text>
          </Pressable>
        </View>

        {onAccount && (
          <Pressable onPress={onAccount}>
            <Card style={{ borderColor: colors.primary, backgroundColor: colors.primarySoft }}>
              <Text style={[styles.body, { color: colors.primary }]}>💾 {L.save[lang]}</Text>
            </Card>
          </Pressable>
        )}

        <Card>
          <View style={[styles.row, { justifyContent: 'space-around' }]}>
            {[
              { n: words.seen, label: L.seen[lang] },
              { n: words.learned, label: L.learned[lang] },
              { n: state.missionsDone.length, label: L.missions[lang] },
            ].map((x) => (
              <View key={x.label} style={{ alignItems: 'center' }}>
                <Text style={styles.h1}>{x.n}</Text>
                <Text style={styles.muted}>{x.label}</Text>
              </View>
            ))}
          </View>
          <Text style={[styles.muted, { fontSize: 12 }]}>{L.learnedHint[lang]}</Text>
        </Card>

        {due > 0 && (
          <Card>
            <Text style={styles.h2}>{t(lang, 'review')}</Text>
            <Text style={styles.body}>
              {due} {t(lang, 'reviewDue')}
            </Text>
            <Btn label={t(lang, 'startReview')} onPress={onReview} />
          </Card>
        )}

        {levels.map((lvl) => {
          const p = levelProgress(lvl, state.completedLessons, state.talks);
          const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
          return (
            <View key={lvl.id} style={{ gap: 10 }}>
              <View style={[styles.row, { justifyContent: 'space-between', marginTop: 8 }]}>
                <Text style={styles.h2}>{lvl.title[lang]}</Text>
                <Text style={styles.muted}>
                  {pct}% {L.toNext[lang]}
                </Text>
              </View>
              <View style={bar}>
                <View style={[barFill, { width: `${pct}%` }]} />
              </View>
              {lvl.units.map(unitCard)}
            </View>
          );
        })}
      </Page>
    </>
  );
}

const bar = { height: 8, borderRadius: 4, backgroundColor: colors.border, overflow: 'hidden' } as const;
const barFill = { height: 8, borderRadius: 4, backgroundColor: colors.primary } as const;
