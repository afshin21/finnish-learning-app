import { Vazirmatn_400Regular, Vazirmatn_700Bold, useFonts } from '@expo-google-fonts/vazirmatn';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, SafeAreaView, Text, View } from 'react-native';
import { Btn, colors, styles } from './src/components/ui';
import { lessonById } from './src/content/lessons';
import type { Lang } from './src/content/types';
import { identify, track } from './src/lib/analytics';
import { t } from './src/lib/i18n';
import {
  addAiCards,
  addCards,
  loadState,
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

type Route =
  | { name: 'home' }
  | { name: 'lesson'; id: string }
  | { name: 'practice'; id: string }
  | { name: 'review' }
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

  useEffect(() => {
    if (state) saveState(state);
  }, [state]);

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
  const lesson = 'id' in route ? lessonById(route.id) : undefined;
  const scenario = 'sid' in route ? scenarioById(route.sid) : undefined;

  let screen;
  if (route.name === 'scenario' && scenario) {
    screen = (
      <ScenarioScreen
        scenario={scenario}
        state={state}
        lang={lang}
        onBack={() => setRoute({ name: 'home' })}
        onLesson={() => {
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
        onBack={() => setRoute({ name: 'scenario', sid: scenario.id })}
        onFinish={(cards, weak) => update((s) => markActive(addAiCards(s, scenario.id, cards, weak)))}
      />
    );
  } else if (route.name === 'lesson' && lesson) {
    screen = (
      <LessonIntro
        lesson={lesson}
        lang={lang}
        onBack={() => setRoute({ name: 'home' })}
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
          setRoute({ name: 'home' });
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
        onOpenLesson={(id) => {
          track('lesson_opened', { lesson: id });
          setRoute({ name: 'lesson', id });
        }}
        onReview={() => {
          track('review_started');
          setRoute({ name: 'review' });
        }}
        onSetLang={(l) => update((s) => ({ ...s, lang: l }))}
        onOpenScenario={(sid) => {
          track('scenario_opened', { scenario: sid });
          setRoute({ name: 'scenario', sid });
        }}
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

