import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Btn, colors, fonts, styles } from '../components/ui';
import { unitById } from '../content/curriculum';
import type { Lang } from '../content/types';
import { track } from '../lib/analytics';
import type { Profile } from '../lib/store';

type T = { fa: string; en: string };
type Opt = { id: string; emoji?: string; label: T; hint?: T };

const LEVELS: Opt[] = [
  { id: 'zero', emoji: '🌱', label: { fa: 'تازه شروع کرده‌ام', en: "I'm new to Finnish" } },
  { id: 'words', emoji: '🌿', label: { fa: 'چند کلمه و سلام بلدم', en: 'I know a few words' } },
  { id: 'basic', emoji: '🌳', label: { fa: 'می‌توانم گفتگوی ساده داشته باشم', en: 'I can have simple conversations' } },
  { id: 'more', emoji: '🏔️', label: { fa: 'درباره‌ی موضوع‌های مختلف حرف می‌زنم', en: 'I can talk about many topics' } },
];

const STAY: Opt[] = [
  { id: 'not-yet', emoji: '✈️', label: { fa: 'هنوز نیامده‌ام', en: "I haven't moved yet" } },
  { id: 'lt6m', emoji: '📦', label: { fa: 'کمتر از ۶ ماه', en: 'Less than 6 months' } },
  { id: '6m-2y', emoji: '🏠', label: { fa: '۶ ماه تا ۲ سال', en: '6 months to 2 years' } },
  { id: 'gt2y', emoji: '🌲', label: { fa: 'بیشتر از ۲ سال', en: 'More than 2 years' } },
];

/** Reasons, each pointing at the unit that serves it best. */
const GOALS: (Opt & { unit?: string })[] = [
  { id: 'daily', emoji: '🛒', label: { fa: 'کارهای روزمره و خرید', en: 'Daily life and shopping' }, unit: 'u4' },
  { id: 'work', emoji: '💼', label: { fa: 'پیدا کردن کار یا کار بهتر', en: 'Get a job or a better one' }, unit: 'u10' },
  { id: 'study', emoji: '🎓', label: { fa: 'درس خواندن در فنلاند', en: 'Study in Finland' }, unit: 'u10' },
  { id: 'yki', emoji: '📝', label: { fa: 'آزمون YKI و تابعیت', en: 'YKI test and citizenship' } },
  { id: 'kids', emoji: '🧸', label: { fa: 'مدرسه و مهدکودک بچه‌ها', en: "My kids' school and daycare" }, unit: 'u6' },
  { id: 'health', emoji: '🩺', label: { fa: 'دکتر و داروخانه', en: 'Doctor and pharmacy' }, unit: 'u9' },
  { id: 'people', emoji: '☕', label: { fa: 'دوست پیدا کردن و حرف زدن با فنلاندی‌ها', en: 'Make friends and talk with Finns' }, unit: 'u1' },
];

const MINUTES: Opt[] = [
  { id: '5', label: { fa: '۵ دقیقه در روز', en: '5 min / day' }, hint: { fa: 'سبک', en: 'Light' } },
  { id: '10', label: { fa: '۱۰ دقیقه در روز', en: '10 min / day' }, hint: { fa: 'منظم', en: 'Steady' } },
  { id: '15', label: { fa: '۱۵ دقیقه در روز', en: '15 min / day' }, hint: { fa: 'جدی', en: 'Serious' } },
  { id: '20', label: { fa: '۲۰ دقیقه در روز', en: '20 min / day' }, hint: { fa: 'فشرده', en: 'Intense' } },
];

const TIMES: Opt[] = [
  { id: 'morning', emoji: '🌅', label: { fa: 'صبح، قبل از کار', en: 'Morning, before work' } },
  { id: 'commute', emoji: '🚌', label: { fa: 'توی اتوبوس و مترو', en: 'On the bus or metro' } },
  { id: 'lunch', emoji: '🥪', label: { fa: 'وقت ناهار', en: 'Lunch break' } },
  { id: 'evening', emoji: '🌙', label: { fa: 'شب', en: 'Evening' } },
];

const S = {
  hi: { fa: 'سلام! من نورپا هستم، فُک کوچولوی دریاچه‌ی سایما 🦭 قبل از شروع، ۵ سؤال کوتاه دارم تا مسیرت را بچینم.', en: "Hi! I'm Norppa, the little Saimaa seal 🦭 Five quick questions before we plan your path." },
  level: { fa: 'چقدر فنلاندی بلدی؟', en: 'How much Finnish do you know?' },
  levelNew: { fa: 'عالیه! از صفر و قدم‌به‌قدم شروع می‌کنیم.', en: "Great! We'll start from zero, step by step." },
  levelSome: { fa: 'خوبه! فصل‌های اول را برایت باز کردم. هر جا را بلدی، با «این فصل را بلدم» رد کن.', en: "Nice! I've opened the first units. Skip anything you know with \"I know this\"." },
  stay: { fa: 'چند وقت است در فنلاند زندگی می‌کنی؟', en: 'How long have you lived in Finland?' },
  goals: { fa: 'فنلاندی را برای چه می‌خواهی؟ (چند مورد را می‌توانی انتخاب کنی)', en: 'Why are you learning Finnish? (pick as many as you like)' },
  goalsReply: { fa: 'دلیل‌های خوبی است! درس‌ها را بر اساس همین موقعیت‌های واقعی چیده‌ایم.', en: "Great reasons! Lessons are built around exactly these real situations." },
  minutes: { fa: 'هر روز چقدر وقت می‌گذاری؟', en: "What's your daily goal?" },
  minutesReply: { fa: 'یعنی حدود {n} لغت جدید در هفته. کم ولی هر روز، بهتر از زیاد و گاهی است.', en: "That's about {n} new words a week. A little every day beats a lot now and then." },
  time: { fa: 'بهترین وقت تمرین برایت کی است؟', en: "When's the best time for you to practise?" },
  planTitle: { fa: 'برنامه‌ی تو آماده است!', en: 'Your plan is ready!' },
  planStart: { fa: 'شروع از', en: 'Start at' },
  planDaily: { fa: 'هدف روزانه', en: 'Daily goal' },
  planFocus: { fa: 'موضوع‌های مهم برای تو', en: 'Topics that matter to you' },
  planAi: { fa: 'آخر هر فصل، یک موقعیت واقعی را با هوش مصنوعی تمرین می‌کنی.', en: 'Each unit ends with a real-life situation you practise with AI.' },
  min: { fa: 'دقیقه', en: 'min' },
  cont: { fa: 'ادامه', en: 'Continue' },
  later: { fa: 'بعداً', en: 'Maybe later' },
  commit: { fa: 'قبول، هر روز تمرین می‌کنم!', en: "I'm in!" },
  go: { fa: 'بزن بریم!', en: "Let's go!" },
  skipAll: { fa: 'رد کردن', en: 'Skip' },
} as const;

const fmt = (s: string, n: number, lang: Lang) =>
  s.replace('{n}', lang === 'fa' ? n.toLocaleString('fa-IR') : String(n));

const STEPS = ['hi', 'level', 'levelReply', 'stay', 'goals', 'goalsReply', 'minutes', 'time', 'plan'] as const;
type Step = (typeof STEPS)[number];

export function Onboarding({
  lang,
  onDone,
}: {
  lang: Lang;
  onDone: (p: Profile, unlock: string[]) => void;
}) {
  const [i, setI] = useState(0);
  const [level, setLevel] = useState<string>();
  const [stay, setStay] = useState<string>();
  const [goals, setGoals] = useState<string[]>([]);
  const [minutes, setMinutes] = useState<string>();
  const [time, setTime] = useState<string>();
  const step: Step = STEPS[i];
  const knowsSome = level === 'basic' || level === 'more';

  const next = () => {
    track('onboarding_step', { step, i });
    setI((n) => Math.min(n + 1, STEPS.length - 1));
  };
  const back = () => setI((n) => Math.max(n - 1, 0));

  const finish = () => {
    const profile: Profile = {
      level: level ?? 'zero',
      stay: stay ?? null,
      goals,
      dailyMinutes: Number(minutes ?? 10),
      practiceTime: time ?? null,
    };
    track('onboarding_done', { ...profile, goals: goals.join(',') });
    onDone(profile, knowsSome ? ['u1', 'u2', 'u3', 'u4'] : []);
  };

  const say = (text: string, big = false) => (
    <View style={[o.sayRow, big && { flexDirection: 'column', alignItems: 'center' }]}>
      <Text style={{ fontSize: big ? 72 : 44 }}>🦭</Text>
      <View style={[o.bubble, big && { alignSelf: 'stretch' }]}>
        <Text style={[styles.body, { fontSize: big ? 18 : 17, lineHeight: big ? 30 : 28 }]}>{text}</Text>
      </View>
    </View>
  );

  const choice = (opts: Opt[], value: string | undefined, set: (v: string) => void) =>
    opts.map((opt) => {
      const sel = value === opt.id;
      return (
        <Pressable key={opt.id} onPress={() => set(opt.id)} style={[o.opt, sel && o.optSel]} accessibilityRole="radio" accessibilityState={{ selected: sel }}>
          {opt.emoji ? <Text style={{ fontSize: 24 }}>{opt.emoji}</Text> : null}
          <Text style={[o.optText, sel && { color: colors.primary }]}>{opt.label[lang]}</Text>
          {opt.hint ? <Text style={styles.muted}>{opt.hint[lang]}</Text> : null}
        </Pressable>
      );
    });

  const wordsPerWeek = Number(minutes ?? 10) * 5;
  const focusUnits = Array.from(new Set(GOALS.filter((g) => goals.includes(g.id) && g.unit).map((g) => g.unit!)))
    .map((id) => unitById(id))
    .filter((u) => !!u);

  let body;
  let cta: { label: string; onPress: () => void; disabled?: boolean } = { label: S.cont[lang], onPress: next };
  let secondary: { label: string; onPress: () => void } | undefined;

  switch (step) {
    case 'hi':
      body = <View style={o.center}>{say(S.hi[lang], true)}</View>;
      break;
    case 'level':
      body = (
        <>
          {say(S.level[lang])}
          {choice(LEVELS, level, setLevel)}
        </>
      );
      cta.disabled = !level;
      break;
    case 'levelReply':
      body = <View style={o.center}>{say(knowsSome ? S.levelSome[lang] : S.levelNew[lang], true)}</View>;
      break;
    case 'stay':
      body = (
        <>
          {say(S.stay[lang])}
          {choice(STAY, stay, setStay)}
        </>
      );
      cta.disabled = !stay;
      break;
    case 'goals':
      body = (
        <>
          {say(S.goals[lang])}
          {GOALS.map((g) => {
            const sel = goals.includes(g.id);
            return (
              <Pressable
                key={g.id}
                onPress={() => setGoals((gs) => (sel ? gs.filter((x) => x !== g.id) : [...gs, g.id]))}
                style={[o.opt, sel && o.optSel]}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: sel }}
              >
                <Text style={{ fontSize: 24 }}>{g.emoji}</Text>
                <Text style={[o.optText, sel && { color: colors.primary }]}>{g.label[lang]}</Text>
                <View style={[o.check, sel && o.checkSel]}>{sel ? <Text style={o.checkMark}>✓</Text> : null}</View>
              </Pressable>
            );
          })}
        </>
      );
      cta.disabled = goals.length === 0;
      break;
    case 'goalsReply':
      body = <View style={o.center}>{say(S.goalsReply[lang], true)}</View>;
      break;
    case 'minutes':
      body = (
        <>
          {say(minutes ? fmt(S.minutesReply[lang], wordsPerWeek, lang) : S.minutes[lang])}
          {choice(MINUTES, minutes, setMinutes)}
        </>
      );
      cta = { label: S.commit[lang], onPress: next, disabled: !minutes };
      break;
    case 'time':
      body = (
        <>
          {say(S.time[lang])}
          {choice(TIMES, time, setTime)}
        </>
      );
      cta.disabled = !time;
      secondary = { label: S.later[lang], onPress: () => { setTime(undefined); next(); } };
      break;
    case 'plan':
      body = (
        <>
          {say(S.planTitle[lang])}
          <View style={[styles.card, { gap: 14 }]}>
            <Row icon="📍" label={S.planStart[lang]} value={`${unitById('u1')?.title[lang] ?? ''}${knowsSome ? ' · A1.1' : ''}`} />
            <Row icon="🎯" label={S.planDaily[lang]} value={`${Number(minutes ?? 10).toLocaleString(lang === 'fa' ? 'fa-IR' : 'en')} ${S.min[lang]}`} />
            {focusUnits.length > 0 && (
              <Row icon="⭐" label={S.planFocus[lang]} value={focusUnits.map((u) => `${u!.emoji} ${u!.title[lang]}`).join('\n')} />
            )}
            <Row icon="🤖" label="" value={S.planAi[lang]} />
          </View>
        </>
      );
      cta = { label: S.go[lang], onPress: finish };
      break;
  }

  const pct = Math.round((i / (STEPS.length - 1)) * 100);
  return (
    <View style={{ flex: 1 }}>
      <View style={o.top}>
        {i > 0 ? (
          <Pressable onPress={back} hitSlop={12} accessibilityLabel="back">
            <Text style={o.backArrow}>{lang === 'fa' ? '→' : '←'}</Text>
          </Pressable>
        ) : (
          <View style={{ width: 22 }} />
        )}
        <View style={o.bar}>
          <View style={[o.barFill, { width: `${Math.max(pct, 4)}%` }]} />
        </View>
      </View>
      <ScrollView contentContainerStyle={o.body}>{body}</ScrollView>
      <View style={o.footer}>
        <Btn label={cta.label} onPress={cta.onPress} disabled={cta.disabled} />
        {secondary && <Btn label={secondary.label} kind="ghost" onPress={secondary.onPress} />}
      </View>
    </View>
  );
}

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={[styles.row, { alignItems: 'flex-start', flexWrap: 'nowrap' }]}>
      <Text style={{ fontSize: 22 }}>{icon}</Text>
      <View style={{ flexShrink: 1, gap: 2 }}>
        {label ? <Text style={styles.muted}>{label}</Text> : null}
        <Text style={[styles.body, { fontFamily: fonts.bold }]}>{value}</Text>
      </View>
    </View>
  );
}

const o = {
  top: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 8, width: '100%', maxWidth: 640, alignSelf: 'center' },
  backArrow: { fontSize: 22, color: colors.muted, fontFamily: fonts.bold },
  bar: { flex: 1, height: 10, borderRadius: 5, backgroundColor: colors.border, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 5, backgroundColor: colors.primary },
  body: { padding: 18, gap: 12, flexGrow: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  center: { flex: 1, justifyContent: 'center', paddingVertical: 40 },
  sayRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  bubble: { flexShrink: 1, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.primary, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 16 },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.border, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  optSel: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  optText: { flex: 1, fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  check: { width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  checkSel: { backgroundColor: colors.primary, borderColor: colors.primary },
  checkMark: { color: '#fff', fontFamily: fonts.bold, fontSize: 14 },
  footer: { padding: 18, gap: 4, width: '100%', maxWidth: 640, alignSelf: 'center' },
} as const;
