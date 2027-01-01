import type { Translated } from './types';

/** A real-life situation: a short lesson, an AI role-play and a real-world mission. */
export type Scenario = {
  id: string;
  /** Optional lesson taught right before the conversation (older, stand-alone situations). */
  lessonId?: string;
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
    id: 'neighbour',
    emoji: '🏠',
    titleFi: 'Naapuri',
    title: { fa: 'سلام به همسایه', en: 'Saying hi to the neighbour' },
    persona: {
      name: 'Matti',
      role: { fa: 'همسایه', en: 'Neighbour' },
      brief:
        'You are Matti, a friendly older Finnish man who lives next door. You meet the learner in the stairwell of your apartment building in the morning. ' +
        'Greet them, ask how they are, answer when they ask you, maybe mention the weather very simply (for example "Tänään on kylmä!"), thank them and say goodbye.',
      opening: { fi: 'Huomenta!', tr: { fa: 'صبح بخیر!', en: 'Good morning!' } },
    },
    task: {
      fa: 'به همسایه سلام کن، حالش را بپرس، به سؤالش جواب بده و خداحافظی کن.',
      en: 'Greet your neighbour, ask how they are, answer their question and say goodbye.',
    },
    missions: [
      { level: 'easy', text: { fa: 'امروز به یک نفر در فروشگاه یا اتوبوس بگو «Hei!» یا «Kiitos!»', en: 'Today say "Hei!" or "Kiitos!" to someone in a shop or on the bus.' } },
      { level: 'medium', text: { fa: 'به همسایه‌ات «Huomenta!» یا «Iltaa!» بگو.', en: 'Say "Huomenta!" or "Iltaa!" to a neighbour.' } },
      { level: 'hard', text: { fa: 'از یک نفر بپرس «Mitä kuuluu?» و جوابش را گوش بده.', en: 'Ask someone "Mitä kuuluu?" and listen to the answer.' } },
    ],
  },
  {
    id: 'classroom',
    emoji: '🏫',
    titleFi: 'Suomen kurssi',
    title: { fa: 'آشنایی در کلاس زبان', en: 'Meeting people in Finnish class' },
    persona: {
      name: 'Anna',
      role: { fa: 'معلم کلاس زبان', en: 'Finnish teacher' },
      brief:
        'You are Anna, a warm Finnish teacher on the first day of a Finnish course for immigrants. Get to know the learner: ' +
        'ask their name, where they are from, where they live (city), and which languages they speak. Tell them one or two things about yourself too (you are from Tampere, you live in Helsinki).',
      opening: { fi: 'Hei! Minä olen Anna. Tervetuloa kurssille!', tr: { fa: 'سلام! من آنا هستم. به کلاس خوش اومدی!', en: 'Hi! I am Anna. Welcome to the course!' } },
    },
    task: {
      fa: 'خودت را معرفی کن: اسم، اهل کجا، کجا زندگی می‌کنی و چه زبان‌هایی بلدی.',
      en: 'Introduce yourself: your name, where you are from, where you live and which languages you speak.',
    },
    missions: [
      { level: 'easy', text: { fa: 'جمله‌ی «Minä olen …» را با اسم خودت بلند بگو و ضبط کن.', en: 'Say "Minä olen …" with your name out loud and record it.' } },
      { level: 'medium', text: { fa: 'به یک فنلاندی بگو «Puhun vähän suomea.»', en: 'Tell a Finn "Puhun vähän suomea."' } },
      { level: 'hard', text: { fa: 'خودت را به فنلاندی به یک نفر معرفی کن: اسم، کشور و شهر.', en: 'Introduce yourself in Finnish to someone: name, country and city.' } },
    ],
  },
  {
    id: 'reception',
    emoji: '📋',
    titleFi: 'Vastaanotossa',
    title: { fa: 'پر کردن فرم با منشی', en: 'Filling in a form at reception' },
    persona: {
      name: 'Sanna',
      role: { fa: 'منشی پذیرش', en: 'Receptionist' },
      brief:
        'You are Sanna, a receptionist at a health centre (terveysasema) filling in a registration form for a new patient. ' +
        'Ask one thing at a time: first name, surname, age, phone number, address. Repeat numbers back to check them. If something is unclear, ask again kindly. Finish with "Kiitos, valmista!"',
      opening: { fi: 'Hei! Täytetään lomake. Mikä on sinun etunimesi?', tr: { fa: 'سلام! بیا فرم رو پر کنیم. نام کوچکت چیه؟', en: "Hi! Let's fill in the form. What is your first name?" } },
    },
    task: {
      fa: 'به سؤال‌های منشی جواب بده: نام، نام خانوادگی، سن، شماره تلفن و آدرس.',
      en: 'Answer the receptionist: first name, surname, age, phone number and address.',
    },
    missions: [
      { level: 'easy', text: { fa: 'شماره تلفن خودت را به فنلاندی بلند بخوان.', en: 'Read your own phone number out loud in Finnish.' } },
      { level: 'medium', text: { fa: 'سنت و سن یکی از اعضای خانواده‌ات را به فنلاندی بگو.', en: 'Say your age and a family member’s age in Finnish.' } },
      { level: 'hard', text: { fa: 'یک فرم واقعی فنلاندی (مثلاً کتابخانه) را خودت پر کن.', en: 'Fill in a real Finnish form yourself (e.g. a library card).' } },
    ],
  },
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
