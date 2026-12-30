import type { Translated } from './types';

/** A real-life situation: a short lesson, an AI role-play and a real-world mission. */
export type Scenario = {
  id: string;
  lessonId: string;
  emoji: string;
  titleFi: string;
  title: Translated;
  /** Who the AI plays and what happens. Sent to the model, so written in English. */
  persona: {
    name: string;
    role: Translated;
    brief: string;
    opening: { fi: string; tr: Translated };
  };
  /** What the learner should get done in the conversation. */
  task: Translated;
  /** Real-world missions, easy to hard. */
  missions: { level: 'easy' | 'medium' | 'hard'; text: Translated }[];
};

export const scenarios: Scenario[] = [
  {
    id: 'pharmacy',
    lessonId: 'a1-03-pharmacy',
    emoji: '💊',
    titleFi: 'Apteekissa',
    title: { fa: 'در داروخانه', en: 'At the pharmacy' },
    persona: {
      name: 'Laura',
      role: { fa: 'داروساز', en: 'Pharmacist' },
      brief:
        'You are Laura, a friendly pharmacist at a K-Apteekki pharmacy in Helsinki. The customer has a headache and a slight fever and wants something for it. ' +
        'Ask natural pharmacist questions, one at a time: what the problem is, how long they have had it, whether they have a prescription, whether they have allergies or take other medicine, ' +
        'then suggest an over-the-counter painkiller (for example Panadol or Burana), say how to take it (dose and times per day), and how they want to pay. ' +
        'Add one small surprise question at some point (for example: is the medicine for an adult or a child?).',
      opening: {
        fi: 'Hei! Miten voin auttaa?',
        tr: { fa: 'سلام! چطور می‌تونم کمکتون کنم؟', en: 'Hi! How can I help?' },
      },
    },
    task: {
      fa: 'بگو سرت درد می‌کند و کمی تب داری، یک مسکن بخر و بپرس روزی چند بار باید بخوری.',
      en: 'Say you have a headache and a slight fever, buy a painkiller and ask how many times a day to take it.',
    },
    missions: [
      { level: 'easy', text: { fa: 'در داروخانه به فنلاندی سلام کن و بگو «Kiitos, hei hei!»', en: 'At a pharmacy, greet in Finnish and say "Kiitos, hei hei!"' } },
      { level: 'medium', text: { fa: 'یک سؤال کوتاه به فنلاندی بپرس، مثلاً «Missä on kipulääkkeet?»', en: 'Ask one short question in Finnish, e.g. "Missä on kipulääkkeet?"' } },
      { level: 'hard', text: { fa: 'کل خریدت در داروخانه را به فنلاندی انجام بده.', en: 'Do your whole pharmacy visit in Finnish.' } },
    ],
  },
];

export const scenarioById = (id: string) => scenarios.find((s) => s.id === id);
