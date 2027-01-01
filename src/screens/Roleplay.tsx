import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View, type ScrollViewInstance } from 'react-native';
import { Btn, Card, colors, Fi, fonts, Header, SpeakBtn, styles } from '../components/ui';
import type { Scenario } from '../content/scenarios';
import type { Lang } from '../content/types';
import { AiError, chat, howToSay, type ChatReply, type Pair, type SayReply, type Turn } from '../lib/ai';
import { track } from '../lib/analytics';
import { canListen, listenFi } from '../lib/listen';
import { speakFi } from '../lib/speech';

const L = {
  placeholder: { fa: 'به فنلاندی بنویس…', en: 'Write in Finnish…' },
  send: { fa: 'ارسال', en: 'Send' },
  listening: { fa: 'گوش می‌دهم… حرف بزن', en: 'Listening… speak now' },
  howToSay: { fa: '🆘 چطور بگم؟', en: '🆘 How do I say…?' },
  howPlaceholder: { fa: 'جمله‌ات را به فارسی بنویس', en: 'Write what you want to say' },
  translate: { fa: 'تبدیل', en: 'Translate' },
  formal: { fa: 'کتابی', en: 'Standard' },
  spoken: { fa: 'گفتاری', en: 'Spoken' },
  use: { fa: 'استفاده', en: 'Use' },
  showTr: { fa: 'ترجمه', en: 'Translation' },
  better: { fa: 'بهتره بگی:', en: 'Better:' },
  inSpeech: { fa: 'در گفتار:', en: 'In speech:' },
  ideas: { fa: 'می‌تونی بگی:', en: 'You could say:' },
  finish: { fa: 'پایان و گزارش', en: 'Finish and report' },
  errNoKey: {
    fa: 'گفت‌وگو با هوش مصنوعی هنوز فعال نشده (کلید API تنظیم نشده).',
    en: 'AI conversation is not switched on yet (no API key set).',
  },
  errOther: { fa: 'ارتباط برقرار نشد. دوباره امتحان کن.', en: 'Something went wrong. Please try again.' },
  retry: { fa: 'دوباره', en: 'Retry' },
  reportTitle: { fa: 'گزارش گفت‌وگو', en: 'Conversation report' },
  taskDone: { fa: '🎉 کارت را انجام دادی!', en: '🎉 You completed the task!' },
  taskNotDone: { fa: 'گفت‌وگو تمام شد. دفعه‌ی بعد سعی کن کار را کامل کنی.', en: 'Conversation ended. Next time try to finish the task.' },
  yourMsgs: { fa: 'پیام به فنلاندی', en: 'messages in Finnish' },
  fixes: { fa: 'جمله‌هایی که باید درست‌تر بگی', en: 'Sentences to fix' },
  newWords: { fa: 'لغت‌های تازه', en: 'New words' },
  added: { fa: 'کارت به مرور اضافه شد.', en: 'cards added to your review.' },
  back: { fa: 'بازگشت به موقعیت', en: 'Back to the situation' },
  noFixes: { fa: 'اشتباهی نداشتی. عالی!', en: 'No mistakes. Great!' },
} as const;

type Msg =
  | { role: 'assistant'; fi: string; tr: string; suggestions: Pair[] }
  | { role: 'user'; text: string; correction?: ChatReply['correction'] };

export function Roleplay({
  scenario,
  lang,
  weakWords,
  vocab,
  onBack,
  onFinish,
}: {
  scenario: Scenario;
  lang: Lang;
  weakWords: string[];
  vocab?: string[];
  onBack: () => void;
  onFinish: (cards: { fi: string; tr: string }[], weak: string[]) => void;
}) {
  const p = scenario.persona;
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'assistant', fi: p.opening.fi, tr: p.opening.tr[lang], suggestions: [] }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState<null | (() => void)>(null);
  const [openTr, setOpenTr] = useState<Record<number, boolean>>({});
  const [newWords, setNewWords] = useState<Pair[]>([]);
  const [taskDone, setTaskDone] = useState(false);
  const [report, setReport] = useState<null | { cards: number }>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [helpText, setHelpText] = useState('');
  const [helpOut, setHelpOut] = useState<SayReply | null>(null);
  const [helpBusy, setHelpBusy] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    speakFi(p.opening.fi);
    track('roleplay_started', { scenario: scenario.id, returning: weakWords.length > 0 });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const history = (list: Msg[]): Turn[] =>
    list.map((m) => (m.role === 'assistant' ? { role: 'assistant', text: m.fi } : { role: 'user', text: m.text }));

  const send = async (text: string, base: Msg[] = msgs) => {
    const t = text.trim();
    if (!t || busy) return;
    setInput('');
    setError(null);
    const next: Msg[] = [...base, { role: 'user', text: t }];
    setMsgs(next);
    setBusy(true);
    try {
      const r = await chat({
        lang,
        persona: { name: p.name, brief: p.brief, opening: p.opening.fi },
        task: scenario.task.en,
        weakWords,
        vocab,
        history: history(next),
      });
      const withFix = next.map((m, i) => (i === next.length - 1 && m.role === 'user' ? { ...m, correction: r.correction } : m));
      setMsgs([...withFix, { role: 'assistant', fi: r.reply_fi, tr: r.reply_tr, suggestions: r.suggestions ?? [] }]);
      setNewWords((w) => {
        const seen = new Set(w.map((x) => x.fi.toLowerCase()));
        return [...w, ...(r.new_words ?? []).filter((x) => x.fi && !seen.has(x.fi.toLowerCase()))];
      });
      if (r.task_done) setTaskDone(true);
      speakFi(r.reply_fi);
      track('roleplay_turn', { scenario: scenario.id, error: r.correction.has_error, task_done: r.task_done });
    } catch (e) {
      setError(e instanceof AiError && e.message === 'not_configured' ? L.errNoKey[lang] : L.errOther[lang]);
      setMsgs(base);
      setInput(t);
    } finally {
      setBusy(false);
      setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
    }
  };

  const mic = async () => {
    if (listening) {
      listening();
      return;
    }
    const l = listenFi();
    setListening(() => l.stop);
    const heard = await l.promise;
    setListening(null);
    if (heard) setInput((x) => (x ? x + ' ' : '') + heard);
  };

  const askHelp = async () => {
    if (!helpText.trim() || helpBusy) return;
    setHelpBusy(true);
    try {
      setHelpOut(await howToSay(lang, helpText));
      track('how_to_say', { scenario: scenario.id });
    } catch (e) {
      setError(e instanceof AiError && e.message === 'not_configured' ? L.errNoKey[lang] : L.errOther[lang]);
    } finally {
      setHelpBusy(false);
    }
  };

  const fixes = msgs.filter((m): m is Extract<Msg, { role: 'user' }> => m.role === 'user' && !!m.correction?.has_error);
  const userCount = msgs.filter((m) => m.role === 'user').length;

  const finish = () => {
    const cards = [
      ...fixes.map((m) => ({ fi: m.correction!.better_fi, tr: m.correction!.better_tr })),
      ...newWords,
    ].filter((c) => c.fi);
    const weak = [...newWords.map((w) => w.fi), ...fixes.map((m) => m.correction!.better_fi)].slice(0, 10);
    onFinish(cards, weak);
    setReport({ cards: cards.length });
    track('roleplay_finished', { scenario: scenario.id, turns: userCount, fixes: fixes.length, task_done: taskDone });
  };

  if (report) {
    return (
      <>
        <Header title={L.reportTitle[lang]} onBack={onBack} lang={lang} screen={`roleplay-report:${scenario.id}`} />
        <ScrollView contentContainerStyle={styles.page}>
          <Card style={{ alignItems: 'center' }}>
            <Text style={styles.h2}>{taskDone ? L.taskDone[lang] : L.taskNotDone[lang]}</Text>
            <Text style={styles.body}>
              {userCount} {L.yourMsgs[lang]} · {report.cards} {L.added[lang]}
            </Text>
          </Card>
          <Card>
            <Text style={styles.h2}>{L.fixes[lang]}</Text>
            {fixes.length === 0 && <Text style={styles.body}>{L.noFixes[lang]}</Text>}
            {fixes.map((m, i) => (
              <View key={i} style={{ gap: 4, paddingVertical: 6, borderTopWidth: i ? 1 : 0, borderColor: colors.border }}>
                <Fi style={{ color: colors.bad, textDecorationLine: 'line-through' }}>{m.text}</Fi>
                <View style={styles.row}>
                  <SpeakBtn text={m.correction!.better_fi} size={18} />
                  <Fi style={{ color: colors.good, fontWeight: '600' }}>{m.correction!.better_fi}</Fi>
                </View>
                <Text style={styles.muted}>{m.correction!.explanation}</Text>
              </View>
            ))}
          </Card>
          {newWords.length > 0 && (
            <Card>
              <Text style={styles.h2}>{L.newWords[lang]}</Text>
              {newWords.map((w) => (
                <View key={w.fi} style={[styles.row, { justifyContent: 'space-between' }]}>
                  <View style={styles.row}>
                    <SpeakBtn text={w.fi} size={18} />
                    <Fi style={{ fontWeight: '600' }}>{w.fi}</Fi>
                  </View>
                  <Text style={styles.muted}>{w.tr}</Text>
                </View>
              ))}
            </Card>
          )}
          <Btn label={L.back[lang]} onPress={onBack} />
        </ScrollView>
      </>
    );
  }

  const last = msgs[msgs.length - 1];

  return (
    <>
      <Header title={`${scenario.emoji} ${p.name} · ${p.role[lang]}`} onBack={onBack} lang={lang} screen={`roleplay:${scenario.id}`} />
      <ScrollView ref={scroll} contentContainerStyle={[styles.page, { paddingBottom: 24 }]} keyboardShouldPersistTaps="handled">
        <Text style={[styles.muted, { textAlign: 'center' }]}>🎯 {scenario.task[lang]}</Text>
        {msgs.map((m, i) =>
          m.role === 'assistant' ? (
            <View key={i} style={{ alignSelf: 'flex-start', maxWidth: '88%', gap: 4 }}>
              <View style={[bubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.row, { flexWrap: 'nowrap', alignItems: 'flex-start' }]}>
                  <SpeakBtn text={m.fi} size={18} />
                  <Fi style={{ fontSize: 17, flexShrink: 1 }}>{m.fi}</Fi>
                </View>
                {openTr[i] ? (
                  <Text style={styles.muted}>{m.tr}</Text>
                ) : (
                  <Pressable onPress={() => setOpenTr((o) => ({ ...o, [i]: true }))}>
                    <Text style={[styles.muted, { color: colors.primary }]}>{L.showTr[lang]}</Text>
                  </Pressable>
                )}
              </View>
            </View>
          ) : (
            <View key={i} style={{ alignSelf: 'flex-end', maxWidth: '88%', gap: 4 }}>
              <View style={[bubble, { backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }]}>
                <Fi style={{ fontSize: 17 }}>{m.text}</Fi>
              </View>
              {m.correction && m.correction.explanation ? (
                <View
                  style={[
                    bubble,
                    { backgroundColor: m.correction.has_error ? colors.badSoft : colors.goodSoft, borderColor: 'transparent', gap: 2 },
                  ]}
                >
                  {m.correction.has_error ? (
                    <>
                      <Text style={styles.muted}>{L.better[lang]}</Text>
                      <View style={styles.row}>
                        <SpeakBtn text={m.correction.better_fi} size={16} />
                        <Fi style={{ fontWeight: '600', flexShrink: 1 }}>{m.correction.better_fi}</Fi>
                      </View>
                    </>
                  ) : null}
                  {m.correction.spoken_fi && m.correction.spoken_fi !== m.correction.better_fi ? (
                    <Text style={styles.muted}>
                      {L.inSpeech[lang]} <Fi style={styles.muted}>{m.correction.spoken_fi}</Fi>
                    </Text>
                  ) : null}
                  <Text style={[styles.muted, { color: colors.text }]}>
                    {m.correction.has_error ? '' : '✓ '}
                    {m.correction.explanation}
                  </Text>
                </View>
              ) : null}
            </View>
          ),
        )}
        {busy && <ActivityIndicator />}
        {!busy && last.role === 'assistant' && last.suggestions.length > 0 && (
          <View style={{ gap: 6 }}>
            <Text style={styles.muted}>{L.ideas[lang]}</Text>
            {last.suggestions.map((s) => (
              <Pressable key={s.fi} onPress={() => setInput(s.fi)} style={chip}>
                <Fi style={{ color: colors.primary }}>{s.fi}</Fi>
                <Text style={styles.muted}>{s.tr}</Text>
              </Pressable>
            ))}
          </View>
        )}
        {error && (
          <Card style={{ borderColor: colors.bad }}>
            <Text style={styles.body}>{error}</Text>
          </Card>
        )}
        {userCount > 0 && !busy && (
          <Btn label={L.finish[lang]} kind={taskDone ? 'primary' : 'ghost'} onPress={finish} />
        )}
      </ScrollView>

      <View style={composer}>
        {helpOpen && (
          <View style={{ gap: 8 }}>
            <View style={[styles.row, { flexWrap: 'nowrap' }]}>
              <TextInput
                value={helpText}
                onChangeText={setHelpText}
                placeholder={L.howPlaceholder[lang]}
                onSubmitEditing={askHelp}
                style={[field, { textAlign: lang === 'fa' ? 'right' : 'left' }]}
              />
              <Btn label={helpBusy ? '…' : L.translate[lang]} kind="secondary" onPress={askHelp} disabled={helpBusy} />
            </View>
            {helpOut && (
              <View style={{ gap: 6 }}>
                {[
                  { label: L.formal[lang], fi: helpOut.formal_fi },
                  { label: L.spoken[lang], fi: helpOut.spoken_fi },
                ].map((x) => (
                  <View key={x.label} style={[styles.row, { flexWrap: 'nowrap' }]}>
                    <Text style={[styles.muted, { width: 56 }]}>{x.label}</Text>
                    <SpeakBtn text={x.fi} size={16} />
                    <Fi style={{ flex: 1, fontWeight: '600' }}>{x.fi}</Fi>
                    <Pressable
                      onPress={() => {
                        setInput(x.fi);
                        setHelpOpen(false);
                        setHelpOut(null);
                        setHelpText('');
                      }}
                    >
                      <Text style={styles.headerLink}>{L.use[lang]}</Text>
                    </Pressable>
                  </View>
                ))}
                {helpOut.note ? <Text style={styles.muted}>💡 {helpOut.note}</Text> : null}
              </View>
            )}
          </View>
        )}
        <View style={[styles.row, { flexWrap: 'nowrap' }]}>
          <Pressable onPress={() => setHelpOpen((o) => !o)} hitSlop={6}>
            <Text style={{ fontSize: 13, color: colors.primary, fontFamily: fonts.regular }}>{L.howToSay[lang]}</Text>
          </Pressable>
          {listening && <Text style={[styles.muted, { color: colors.bad }]}>● {L.listening[lang]}</Text>}
        </View>
        <View style={[styles.row, { flexWrap: 'nowrap' }]}>
          {canListen() && (
            <Pressable
              onPress={mic}
              accessibilityLabel="microphone"
              style={[micBtn, listening ? { backgroundColor: colors.bad } : null]}
            >
              <Text style={{ fontSize: 22 }}>🎤</Text>
            </Pressable>
          )}
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder={L.placeholder[lang]}
            onSubmitEditing={() => send(input)}
            style={[field, { writingDirection: 'ltr', textAlign: 'left' }]}
            autoCapitalize="sentences"
          />
          <Btn label={L.send[lang]} onPress={() => send(input)} disabled={busy || !input.trim()} />
        </View>
      </View>
    </>
  );
}

const bubble = { borderRadius: 14, padding: 10, borderWidth: 1, gap: 6 } as const;
const chip = {
  borderWidth: 1,
  borderColor: colors.border,
  backgroundColor: colors.card,
  borderRadius: 12,
  padding: 8,
  gap: 2,
  alignSelf: 'flex-start',
} as const;
const composer = {
  borderTopWidth: 1,
  borderTopColor: colors.border,
  backgroundColor: colors.card,
  padding: 10,
  gap: 8,
  width: '100%',
  maxWidth: 640,
  alignSelf: 'center',
} as const;
const field = {
  flex: 1,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
  paddingHorizontal: 12,
  paddingVertical: 10,
  fontSize: 16,
  fontFamily: fonts.regular,
  backgroundColor: '#fff',
} as const;
const micBtn = {
  width: 46,
  height: 46,
  borderRadius: 23,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: colors.primarySoft,
} as const;
