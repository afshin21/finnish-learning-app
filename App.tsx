import { Vazirmatn_400Regular, Vazirmatn_700Bold, useFonts } from '@expo-google-fonts/vazirmatn';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { ActivityIndicator, Platform, SafeAreaView, Text, View } from 'react-native';
import { Btn, colors, styles } from './src/components/ui';
import { lessonById } from './src/content/lessons';
import type { Lang } from './src/content/types';
import { identify, track } from './src/lib/analytics';
import { authEnabled, currentSession, onAuthChange, pullState, pushState } from './src/lib/auth';
import { Account } from './src/screens/Account';
import { Onboarding } from './src/screens/Onboarding';
import { t } from './src/lib/i18n';
import {
  addAiCards,
  addCards,
  loadState,
  reviveState,
  markActive,
  rate,
  saveState,
  wordKey,
  type AppState,
} from './src/lib/store';
import { Home } from './src/screens/Home';
import { LessonIntro } from './src/screens/LessonIntro';
import { Practice } from './src/screens/Practice';
import { Review } from './src/screens/Review';
import { Roleplay } from './src/screens/Roleplay';
import { ScenarioScreen } from './src/screens/Scenario';
import { scenarioById } from './src/content/scenarios';
import { unitById, unitOfScenario, vocabUpTo, allUnits } from './src/content/curriculum';
import { UnitScreen } from './src/screens/Unit';

type Route =
  | { name: 'home' }
  | { name: 'lesson'; id: string }
  | { name: 'practice'; id: string }
  | { name: 'review' }
  | { name: 'account' }
  | { name: 'unit'; uid: string }
  | { name: 'scenario'; sid: string }
  | { name: 'roleplay'; sid: string };

export default function App() {
  const [state, setState] = useState<AppState | null>(null);
  const [route, setRoute] = useState<Route>({ name: 'home' });
  // If the font fails to load, the app falls back to the system font.
  const [fontsLoaded, fontError] = useFonts({ Vazirmatn_400Regular, Vazirmatn_700Bold });

  useEffect(() => {
    loadState().then((s) => {
      identify(s.userId);
      track('app_opened', { lang: s.lang, completed: s.completedLessons.length });
      setState(s);
    });
  }, []);

  // Accounts (optional): keep the session, restore a backup on sign-in, back up progress.
  const [session, setSession] = useState<Session | null>(null);
  const restored = useRef<string | null>(null);
  useEffect(() => {
    if (!authEnabled) return;
    currentSession().then(setSession);
    return onAuthChange(setSession);
  }, []);
  useEffect(() => {
    const uid = session?.user.id;
    if (!uid || !state || restored.current === uid) return;
    restored.current = uid;
    identify(uid);
    pullState<AppState>(uid).then((remote) => {
      // Take the backup when it has more progress than this device.
      if (remote && (remote.completedLessons?.length ?? 0) > state.completedLessons.length) {
        setState((s) => (s ? { ...reviveState(remote), lang: s.lang, userId: s.userId, accountPrompted: true } : s));
      }
      setState((s) => (s ? { ...s, accountPrompted: true } : s));
    });
  }, [session, state]);

  useEffect(() => {
    if (!state) return;
    saveState(state);
    const uid = session?.user.id;
    if (!uid || restored.current !== uid) return;
    const t = setTimeout(() => pushState(uid, state, state.profile), 1500);
    return () => clearTimeout(t);
  }, [state, session]);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined' && state?.lang) {
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
      document.title = t(state.lang, 'appName');
    }
  }, [state?.lang]);

  if (!state || (!fontsLoaded && !fontError)) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  const update = (fn: (s: AppState) => AppState) => setState((s) => (s ? fn(s) : s));

  if (!state.lang) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'center', padding: 24 }}>
        <View style={{ gap: 16, maxWidth: 420, width: '100%', alignSelf: 'center' }}>
          <Text style={[styles.h1, { textAlign: 'center' }]}>🇫🇮 Suomi</Text>
          <Text style={[styles.body, { textAlign: 'center' }]}>زبان برنامه را انتخاب کنید · Choose your language</Text>
          <Btn label="فارسی" onPress={() => { track('lang_chosen', { lang: 'fa' }); update((s) => ({ ...s, lang: 'fa' })); }} />
          <Btn label="English" kind="secondary" onPress={() => { track('lang_chosen', { lang: 'en' }); update((s) => ({ ...s, lang: 'en' })); }} />
        </View>
      </SafeAreaView>
    );
  }

  const lang: Lang = state.lang;
  const shell = (child: React.ReactNode) => (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, direction: lang === 'fa' ? 'rtl' : 'ltr' }}>
      <StatusBar style="dark" />
      {child}
    </SafeAreaView>
  );

  if (!state.profile) {
    return shell(
      <Onboarding
        lang={lang}
        onDone={(profile, unlock) =>
          update((s) => ({ ...s, profile, unlockedUnits: Array.from(new Set([...s.unlockedUnits, ...unlock])) }))
        }
      />,
    );
  }

  if ((authEnabled && !state.accountPrompted && !session) || route.name === 'account') {
    const close = () => {
      update((s) => ({ ...s, accountPrompted: true }));
      setRoute({ name: 'home' });
    };
    return shell(<Account lang={lang} onDone={close} onLater={close} />);
  }
  const lesson = 'id' in route ? lessonById(route.id) : undefined;
  const scenario = 'sid' in route ? scenarioById(route.sid) : undefined;
  const unit = 'uid' in route ? unitById(route.uid) : undefined;
  // Where "back" goes from a lesson or situation: the unit it belongs to, else home.
  const homeOrUnit = (uid?: string): Route => (uid ? { name: 'unit', uid } : { name: 'home' });
  const unitOfLesson = (id: string) => allUnits.find((u) => u.lessonIds.includes(id))?.id;

  let screen;
  if (route.name === 'unit' && unit) {
    screen = (
      <UnitScreen
        unit={unit}
        state={state}
        lang={lang}
        onBack={() => setRoute({ name: 'home' })}
        onLesson={(id) => {
          track('lesson_opened', { lesson: id, unit: unit.id });
          setRoute({ name: 'lesson', id });
        }}
        onScenario={(sid) => {
          track('scenario_opened', { scenario: sid });
          setRoute({ name: 'scenario', sid });
        }}
      />
    );
  } else if (route.name === 'scenario' && scenario) {
    screen = (
      <ScenarioScreen
        scenario={scenario}
        state={state}
        lang={lang}
        onBack={() => setRoute(homeOrUnit(unitOfScenario(scenario.id)?.id))}
        onLesson={() => {
          if (!scenario.lessonId) return;
          track('lesson_opened', { lesson: scenario.lessonId, from: 'scenario' });
          setRoute({ name: 'lesson', id: scenario.lessonId });
        }}
        onTalk={() => setRoute({ name: 'roleplay', sid: scenario.id })}
        onMission={(level) => {
          track('mission_done', { scenario: scenario.id, level });
          update((s) => markActive({ ...s, missionsDone: [...s.missionsDone, `${scenario.id}/${level}`] }));
        }}
      />
    );
  } else if (route.name === 'roleplay' && scenario) {
    screen = (
      <Roleplay
        key={scenario.id}
        scenario={scenario}
        lang={lang}
        weakWords={state.weakWords[scenario.id] ?? []}
        vocab={(() => {
          const u = unitOfScenario(scenario.id);
          return u ? vocabUpTo(u.id) : undefined;
        })()}
        onBack={() => setRoute({ name: 'scenario', sid: scenario.id })}
        onFinish={(cards, weak) => update((s) => markActive(addAiCards(s, scenario.id, cards, weak)))}
      />
    );
  } else if (route.name === 'lesson' && lesson) {
    screen = (
      <LessonIntro
        lesson={lesson}
        lang={lang}
        onBack={() => setRoute(homeOrUnit(unitOfLesson(lesson.id)))}
        onStart={() => {
          track('practice_started', { lesson: lesson.id });
          setRoute({ name: 'practice', id: lesson.id });
        }}
      />
    );
  } else if (route.name === 'practice' && lesson) {
    screen = (
      <Practice
        key={lesson.id}
        lesson={lesson}
        lang={lang}
        onBack={() => setRoute({ name: 'lesson', id: lesson.id })}
        onFinish={(correct, total) => {
          track('lesson_completed', { lesson: lesson.id, correct, total });
          update((s) =>
            markActive(
              addCards(
                {
                  ...s,
                  completedLessons: s.completedLessons.includes(lesson.id)
                    ? s.completedLessons
                    : [...s.completedLessons, lesson.id],
                },
                lesson.words.map((w) => wordKey(lesson.id, w.id)),
              ),
            ),
          );
          setRoute(homeOrUnit(unitOfLesson(lesson.id)));
        }}
      />
    );
  } else if (route.name === 'review') {
    screen = (
      <Review
        state={state}
        lang={lang}
        onRate={(key, g) => update((s) => markActive(rate(s, key, g)))}
        onBack={() => setRoute({ name: 'home' })}
      />
    );
  } else {
    screen = (
      <Home
        state={state}
        onOpenUnit={(uid) => {
          track('unit_opened', { unit: uid });
          setRoute({ name: 'unit', uid });
        }}
        onUnlock={(uid) => {
          track('unit_unlocked', { unit: uid });
          update((s) => ({ ...s, unlockedUnits: [...s.unlockedUnits, uid] }));
        }}
        onReview={() => {
          track('review_started');
          setRoute({ name: 'review' });
        }}
        onSetLang={(l) => update((s) => ({ ...s, lang: l }))}
        onAccount={authEnabled && !session ? () => setRoute({ name: 'account' }) : undefined}
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, direction: lang === 'fa' ? 'rtl' : 'ltr' }}>
      <StatusBar style="dark" />
      {screen}
    </SafeAreaView>
  );
}

