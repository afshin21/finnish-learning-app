import type { Lesson } from './types';

/**
 * Pilot content for the first test version.
 * Every Finnish line and translation must be reviewed by a fluent speaker
 * before it goes to testers.
 */
export const lessons: Lesson[] = [
  {
    id: 'a1-01-greetings',
    level: 'A1',
    titleFi: 'Tervehdykset',
    title: { fa: 'سلام و معرفی', en: 'Greetings and introductions' },
    goal: {
      fa: 'سلام کنید، خودتان را معرفی کنید و بپرسید طرف اهل کجاست.',
      en: 'Say hello, introduce yourself and ask where someone is from.',
    },
    words: [
      { id: 'hei', fi: 'hei', tr: { fa: 'سلام', en: 'hi' }, pos: 'phrase' },
      { id: 'moi', fi: 'moi', tr: { fa: 'سلام (خودمانی)', en: 'hi (casual)' }, pos: 'phrase' },
      { id: 'huomenta', fi: 'huomenta', tr: { fa: 'صبح بخیر', en: 'good morning' }, pos: 'phrase' },
      { id: 'kiitos', fi: 'kiitos', tr: { fa: 'ممنون', en: 'thank you' }, pos: 'phrase' },
      { id: 'anteeksi', fi: 'anteeksi', tr: { fa: 'ببخشید', en: 'sorry / excuse me' }, pos: 'phrase' },
      { id: 'kylla', fi: 'kyllä', tr: { fa: 'بله', en: 'yes' }, pos: 'adv' },
      { id: 'ei', fi: 'ei', tr: { fa: 'نه', en: 'no' }, pos: 'adv' },
      { id: 'nimi', fi: 'nimi', tr: { fa: 'اسم', en: 'name' }, pos: 'noun' },
      { id: 'mina', fi: 'minä', tr: { fa: 'من', en: 'I' }, pos: 'pron' },
      { id: 'sina', fi: 'sinä', tr: { fa: 'تو', en: 'you' }, pos: 'pron' },
      { id: 'olla', fi: 'olla', tr: { fa: 'بودن', en: 'to be' }, pos: 'verb' },
      { id: 'mita-kuuluu', fi: 'mitä kuuluu?', tr: { fa: 'حالت چطوره؟', en: 'how are you?' }, pos: 'phrase' },
      { id: 'hauska-tutustua', fi: 'hauska tutustua', tr: { fa: 'از آشنایی‌ات خوشحالم', en: 'nice to meet you' }, pos: 'phrase' },
      { id: 'nahdaan', fi: 'nähdään', tr: { fa: 'می‌بینمت', en: 'see you' }, pos: 'phrase' },
    ],
    sentences: [
      { id: 's1', fi: 'Hei! Minä olen Sara.', tr: { fa: 'سلام! من سارا هستم.', en: 'Hi! I am Sara.' }, spoken: 'Moi! Mä oon Sara.' },
      { id: 's2', fi: 'Mikä sinun nimesi on?', tr: { fa: 'اسم تو چیست؟', en: 'What is your name?' }, spoken: 'Mikä sun nimi on?' },
      { id: 's3', fi: 'Minun nimeni on Ali.', tr: { fa: 'اسم من علی است.', en: 'My name is Ali.' }, spoken: 'Mun nimi on Ali.' },
      { id: 's4', fi: 'Mistä sinä olet?', tr: { fa: 'تو اهل کجایی؟', en: 'Where are you from?' }, spoken: 'Mistä sä oot?' },
      { id: 's5', fi: 'Minä olen Iranista.', tr: { fa: 'من اهل ایران هستم.', en: 'I am from Iran.' }, spoken: 'Mä oon Iranista.' },
      { id: 's6', fi: 'Mitä kuuluu? Hyvää, kiitos.', tr: { fa: 'حالت چطوره؟ خوبم، ممنون.', en: 'How are you? Good, thanks.' } },
      { id: 's7', fi: 'Hauska tutustua!', tr: { fa: 'از آشنایی‌ات خوشحالم!', en: 'Nice to meet you!' } },
      { id: 's8', fi: 'Nähdään huomenna!', tr: { fa: 'فردا می‌بینمت!', en: 'See you tomorrow!' } },
    ],
    grammar: [
      {
        title: { fa: 'فعل olla (بودن)', en: 'The verb olla (to be)' },
        body: {
          fa: 'در فنلاندی فعل با فاعل صرف می‌شود. برای همین در زبان نوشتاری گاهی ضمیر را حذف می‌کنند: «Olen Sara» یعنی «سارا هستم». در گفتار روزمره شکل‌های کوتاه‌تر رایج است، مثل «mä oon» به‌جای «minä olen».',
          en: 'Finnish verbs change with the subject, so the pronoun is often dropped in writing: "Olen Sara" means "I am Sara". In everyday speech, shorter forms are common, such as "mä oon" instead of "minä olen".',
        },
        table: [
          { fi: 'minä olen', tr: { fa: 'من هستم', en: 'I am' } },
          { fi: 'sinä olet', tr: { fa: 'تو هستی', en: 'you are' } },
          { fi: 'hän on', tr: { fa: 'او است', en: 'he/she is' } },
          { fi: 'me olemme', tr: { fa: 'ما هستیم', en: 'we are' } },
          { fi: 'te olette', tr: { fa: 'شما هستید', en: 'you (pl.) are' } },
          { fi: 'he ovat', tr: { fa: 'آن‌ها هستند', en: 'they are' } },
        ],
      },
      {
        title: { fa: 'اهل کجا؟ پسوند ‎-sta/-stä', en: 'Where from? The ending -sta/-stä' },
        body: {
          fa: 'برای گفتن «از جایی» به آخر اسم ‎-sta یا ‎-stä اضافه می‌کنیم: Iran ← Iranista (از ایران). اینکه a بیاید یا ä به هماهنگی واکه‌ها بستگی دارد که در درس‌های بعد کامل توضیح می‌دهیم.',
          en: 'To say "from somewhere", add -sta or -stä to the noun: Iran → Iranista (from Iran). Whether it is a or ä depends on vowel harmony, covered in a later lesson.',
        },
      },
    ],
    gaps: [
      { sentenceId: 's1', answer: 'olen', distractors: ['olet', 'on', 'ovat'] },
      { sentenceId: 's4', answer: 'olet', distractors: ['olen', 'olemme', 'on'] },
      { sentenceId: 's5', answer: 'Iranista', distractors: ['Iran', 'Iraniin', 'Iranissa'] },
      { sentenceId: 's6', answer: 'kiitos', distractors: ['anteeksi', 'moi', 'ei'] },
    ],
  },
  {
    id: 'a1-02-shop',
    level: 'A1',
    titleFi: 'Kaupassa',
    title: { fa: 'در فروشگاه', en: 'At the shop' },
    goal: {
      fa: 'قیمت بپرسید، چیزی بخواهید و پرداخت کنید.',
      en: 'Ask for prices, ask for things and pay.',
    },
    words: [
      { id: 'kauppa', fi: 'kauppa', tr: { fa: 'فروشگاه', en: 'shop' }, pos: 'noun' },
      { id: 'maito', fi: 'maito', tr: { fa: 'شیر', en: 'milk' }, pos: 'noun' },
      { id: 'leipa', fi: 'leipä', tr: { fa: 'نان', en: 'bread' }, pos: 'noun' },
      { id: 'kahvi', fi: 'kahvi', tr: { fa: 'قهوه', en: 'coffee' }, pos: 'noun' },
      { id: 'vesi', fi: 'vesi', tr: { fa: 'آب', en: 'water' }, pos: 'noun' },
      { id: 'omena', fi: 'omena', tr: { fa: 'سیب', en: 'apple' }, pos: 'noun' },
      { id: 'kassi', fi: 'kassi', tr: { fa: 'کیسه', en: 'bag' }, pos: 'noun' },
      { id: 'kortti', fi: 'kortti', tr: { fa: 'کارت', en: 'card' }, pos: 'noun' },
      { id: 'kateinen', fi: 'käteinen', tr: { fa: 'پول نقد', en: 'cash' }, pos: 'noun' },
      { id: 'paljonko', fi: 'paljonko?', tr: { fa: 'چقدر؟', en: 'how much?' }, pos: 'phrase' },
      { id: 'maksaa', fi: 'maksaa', tr: { fa: 'قیمت داشتن، پرداختن', en: 'to cost, to pay' }, pos: 'verb' },
      { id: 'haluta', fi: 'haluta', tr: { fa: 'خواستن', en: 'to want' }, pos: 'verb' },
      { id: 'ole-hyva', fi: 'ole hyvä', tr: { fa: 'بفرمایید', en: 'here you go' }, pos: 'phrase' },
      { id: 'hei-hei', fi: 'hei hei', tr: { fa: 'خداحافظ', en: 'bye' }, pos: 'phrase' },
    ],
    sentences: [
      { id: 's1', fi: 'Paljonko tämä maksaa?', tr: { fa: 'این چقدر است؟', en: 'How much does this cost?' } },
      { id: 's2', fi: 'Se maksaa kaksi euroa.', tr: { fa: 'دو یورو است.', en: 'It costs two euros.' } },
      { id: 's3', fi: 'Haluan kahvin, kiitos.', tr: { fa: 'یک قهوه می‌خواهم، ممنون.', en: "I'd like a coffee, please." } },
      { id: 's4', fi: 'Maksan kortilla.', tr: { fa: 'با کارت پرداخت می‌کنم.', en: "I'll pay by card." } },
      { id: 's5', fi: 'Tarvitsetko kassin?', tr: { fa: 'کیسه لازم داری؟', en: 'Do you need a bag?' } },
      { id: 's6', fi: 'Ei kiitos.', tr: { fa: 'نه، ممنون.', en: 'No, thanks.' } },
      { id: 's7', fi: 'Missä on maito?', tr: { fa: 'شیر کجاست؟', en: 'Where is the milk?' } },
      { id: 's8', fi: 'Ole hyvä!', tr: { fa: 'بفرمایید!', en: 'Here you go!' } },
    ],
    grammar: [
      {
        title: { fa: 'عددها و حالت partitiivi', en: 'Numbers and the partitive' },
        body: {
          fa: 'بعد از عددهای بزرگ‌تر از یک، اسم به حالت partitiivi می‌رود و معمولاً ‎-a یا ‎-ä می‌گیرد: yksi euro (یک یورو)، ولی kaksi euroa (دو یورو) و kolme omenaa (سه سیب).',
          en: 'After numbers above one, the noun goes into the partitive case, usually ending in -a or -ä: yksi euro (one euro), but kaksi euroa (two euros) and kolme omenaa (three apples).',
        },
        table: [
          { fi: 'yksi', tr: { fa: 'یک', en: 'one' } },
          { fi: 'kaksi', tr: { fa: 'دو', en: 'two' } },
          { fi: 'kolme', tr: { fa: 'سه', en: 'three' } },
          { fi: 'neljä', tr: { fa: 'چهار', en: 'four' } },
          { fi: 'viisi', tr: { fa: 'پنج', en: 'five' } },
          { fi: 'kuusi', tr: { fa: 'شش', en: 'six' } },
          { fi: 'seitsemän', tr: { fa: 'هفت', en: 'seven' } },
          { fi: 'kahdeksan', tr: { fa: 'هشت', en: 'eight' } },
          { fi: 'yhdeksän', tr: { fa: 'نه', en: 'nine' } },
          { fi: 'kymmenen', tr: { fa: 'ده', en: 'ten' } },
        ],
      },
      {
        title: { fa: 'با کارت: پسوند ‎-lla/-llä', en: 'By card: the ending -lla/-llä' },
        body: {
          fa: 'برای گفتن «با چیزی پرداخت کردن» پسوند ‎-lla یا ‎-llä می‌آید: kortti ← kortilla (با کارت)، käteinen ← käteisellä (نقدی). دقت کنید که tt در kortti به t تبدیل می‌شود؛ این «تغییر همخوان» است که بعداً مفصل یاد می‌گیرید.',
          en: 'To say "pay with something", use -lla or -llä: kortti → kortilla (by card), käteinen → käteisellä (in cash). Note that tt in kortti becomes t: this is consonant gradation, covered later.',
        },
      },
    ],
    gaps: [
      { sentenceId: 's2', answer: 'euroa', distractors: ['euro', 'euron', 'eurolla'] },
      { sentenceId: 's4', answer: 'kortilla', distractors: ['kortti', 'korttia', 'kortista'] },
      { sentenceId: 's1', answer: 'maksaa', distractors: ['haluan', 'olen', 'kiitos'] },
      { sentenceId: 's7', answer: 'Missä', distractors: ['Mistä', 'Mikä', 'Paljonko'] },
    ],
  },
];

export const lessonById = (id: string) => lessons.find((l) => l.id === id);
