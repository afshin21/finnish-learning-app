import type { Lesson } from './types';

/**
 * Level A1.1, units 1-3: for learners who know no Finnish yet.
 * Our own sentences and translations. Textbooks were used only as a word checklist.
 * Every line must be reviewed by a fluent speaker before wider testing.
 */
export const a11Lessons: Lesson[] = [
  // ───────────── Unit 1: sounds and greetings ─────────────
  {
    id: 'u1-hello',
    level: 'A1',
    titleFi: 'Hei!',
    title: { fa: 'سلام و خداحافظ', en: 'Hello and goodbye' },
    goal: {
      fa: 'در ساعت‌های مختلف روز سلام کنید و خداحافظی کنید.',
      en: 'Say hello at different times of day and say goodbye.',
    },
    words: [
      { id: 'hei', fi: 'hei', tr: { fa: 'سلام', en: 'hi' }, pos: 'phrase' },
      { id: 'moi', fi: 'moi', tr: { fa: 'سلام (خودمانی)', en: 'hi (casual)' }, pos: 'phrase' },
      { id: 'huomenta', fi: 'huomenta', tr: { fa: 'صبح بخیر', en: 'good morning' }, pos: 'phrase' },
      { id: 'paivaa', fi: 'päivää', tr: { fa: 'روز بخیر', en: 'good day' }, pos: 'phrase' },
      { id: 'iltaa', fi: 'iltaa', tr: { fa: 'عصر بخیر', en: 'good evening' }, pos: 'phrase' },
      { id: 'hei-hei', fi: 'hei hei', tr: { fa: 'خداحافظ', en: 'bye' }, pos: 'phrase' },
      { id: 'nahdaan', fi: 'nähdään', tr: { fa: 'می‌بینمت', en: 'see you' }, pos: 'phrase' },
      { id: 'kiitos', fi: 'kiitos', tr: { fa: 'ممنون', en: 'thank you' }, pos: 'phrase' },
    ],
    sentences: [
      { id: 's1', fi: 'Hei!', tr: { fa: 'سلام!', en: 'Hi!' }, spoken: 'Moi!' },
      { id: 's2', fi: 'Hyvää huomenta!', tr: { fa: 'صبح بخیر!', en: 'Good morning!' }, spoken: 'Huomenta!' },
      { id: 's3', fi: 'Hyvää päivää!', tr: { fa: 'روز بخیر!', en: 'Good day!' }, spoken: 'Päivää!' },
      { id: 's4', fi: 'Hyvää iltaa!', tr: { fa: 'عصر بخیر!', en: 'Good evening!' }, spoken: 'Iltaa!' },
      { id: 's5', fi: 'Kiitos, hei hei!', tr: { fa: 'ممنون، خداحافظ!', en: 'Thanks, bye!' }, spoken: 'Kiitti, moi moi!' },
      { id: 's6', fi: 'Nähdään huomenna!', tr: { fa: 'فردا می‌بینمت!', en: 'See you tomorrow!' } },
    ],
    grammar: [
      {
        title: { fa: 'فنلاندی همان‌طور که نوشته می‌شود خوانده می‌شود', en: 'Finnish is read as it is written' },
        body: {
          fa: 'در فنلاندی هر حرف تقریباً همیشه یک صدا دارد و همه‌ی حروف خوانده می‌شوند. تکیه‌ی کلمه همیشه روی هجای اول است: HUO-men-ta. «Hyvää» یعنی «خوب» و جلوی سلام‌ها می‌آید، ولی در گفتار اغلب حذف می‌شود.',
          en: 'In Finnish each letter almost always has one sound and every letter is pronounced. Stress is always on the first syllable: HUO-men-ta. "Hyvää" means "good" and comes before greetings, but in speech it is often dropped.',
        },
      },
    ],
    gaps: [
      { sentenceId: 's2', answer: 'huomenta', distractors: ['iltaa', 'päivää', 'kiitos'] },
      { sentenceId: 's4', answer: 'iltaa', distractors: ['huomenta', 'hei', 'moi'] },
      { sentenceId: 's5', answer: 'Kiitos', distractors: ['Moi', 'Hyvää', 'Nähdään'] },
    ],
  },
  {
    id: 'u1-sounds',
    level: 'A1',
    titleFi: 'Ä, ö, y',
    title: { fa: 'صداهای خاص فنلاندی و حروف کشیده', en: 'The sounds ä, ö, y and long sounds' },
    goal: {
      fa: 'صداهایی را که در فارسی نیست بشناسید و بفهمید کشیده گفتن حرف، معنی را عوض می‌کند.',
      en: 'Recognise the sounds that Persian lacks and learn that long sounds change meaning.',
    },
    words: [
      { id: 'aiti', fi: 'äiti', tr: { fa: 'مادر', en: 'mother' }, pos: 'noun' },
      { id: 'isa', fi: 'isä', tr: { fa: 'پدر', en: 'father' }, pos: 'noun' },
      { id: 'yo', fi: 'yö', tr: { fa: 'شب', en: 'night' }, pos: 'noun' },
      { id: 'tyo', fi: 'työ', tr: { fa: 'کار', en: 'work' }, pos: 'noun' },
      { id: 'tuli', fi: 'tuli', tr: { fa: 'آتش', en: 'fire' }, pos: 'noun' },
      { id: 'tuuli', fi: 'tuuli', tr: { fa: 'باد', en: 'wind' }, pos: 'noun' },
      { id: 'tee', fi: 'tee', tr: { fa: 'چای', en: 'tea' }, pos: 'noun' },
      { id: 'kylla', fi: 'kyllä', tr: { fa: 'بله', en: 'yes' }, pos: 'adv' },
    ],
    sentences: [
      { id: 's1', fi: 'Äiti ja isä.', tr: { fa: 'مادر و پدر.', en: 'Mother and father.' } },
      { id: 's2', fi: 'Hyvää yötä!', tr: { fa: 'شب بخیر!', en: 'Good night!' } },
      { id: 's3', fi: 'Tee, kiitos.', tr: { fa: 'چای، لطفاً.', en: 'Tea, please.' } },
      { id: 's4', fi: 'Kyllä, kiitos.', tr: { fa: 'بله، ممنون.', en: 'Yes, thank you.' } },
      { id: 's5', fi: 'Tuuli on kylmä.', tr: { fa: 'باد سرد است.', en: 'The wind is cold.' } },
      { id: 's6', fi: 'Hyvää työpäivää!', tr: { fa: 'روز کاری خوبی داشته باشی!', en: 'Have a good working day!' } },
    ],
    grammar: [
      {
        title: { fa: 'ä، ö و y را چطور بگوییم؟', en: 'How to say ä, ö and y' },
        body: {
          fa: 'ä تقریباً همان «ـَ» فارسی است، مثل «سَگ». ولی a صدای «آ»ی کوتاه دارد. ö را این‌طور بگویید: دهان را برای «اِ» آماده کنید و لب‌ها را گرد کنید. y را این‌طور بگویید: «ای» بگویید و لب‌ها را گرد کنید، مثل u در زبان فرانسوی.',
          en: 'ä is like a in "cat". a is a short "ah". For ö, say "e" with rounded lips. For y, say "ee" with rounded lips, like French u or German ü.',
        },
        table: [
          { fi: 'a – ä', tr: { fa: 'آ کوتاه – ـَ', en: 'ah – a (cat)' } },
          { fi: 'o – ö', tr: { fa: 'اُ – اِ با لب گرد', en: 'o – e with round lips' } },
          { fi: 'u – y', tr: { fa: 'او – ای با لب گرد', en: 'oo – ee with round lips' } },
        ],
      },
      {
        title: { fa: 'حرف کشیده معنی را عوض می‌کند', en: 'Long sounds change the meaning' },
        body: {
          fa: 'وقتی حرفی دو بار نوشته شود، آن را کشیده‌تر می‌گوییم: tuli (آتش) ولی tuuli (باد). این تفاوت برای فنلاندی‌ها مهم است. پس حرف‌های دوتایی را واقعاً بکشید.',
          en: 'A doubled letter is said longer: tuli (fire) but tuuli (wind). Finns hear this difference clearly, so really lengthen doubled letters.',
        },
        table: [
          { fi: 'tuli', tr: { fa: 'آتش', en: 'fire' } },
          { fi: 'tuuli', tr: { fa: 'باد', en: 'wind' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's2', answer: 'yötä', distractors: ['yota', 'jötä', 'ytä'] },
      { sentenceId: 's5', answer: 'Tuuli', distractors: ['Tuli', 'Tulli', 'Tuulli'] },
      { sentenceId: 's1', answer: 'Äiti', distractors: ['Aiti', 'Äitti', 'Eiti'] },
    ],
  },
  {
    id: 'u1-polite',
    level: 'A1',
    titleFi: 'Mitä kuuluu?',
    title: { fa: 'حالت چطوره؟ و کلمه‌های مودبانه', en: 'How are you? and polite words' },
    goal: {
      fa: 'حال کسی را بپرسید، جواب بدهید، تشکر و عذرخواهی کنید.',
      en: 'Ask how someone is, answer, say thanks and sorry.',
    },
    words: [
      { id: 'mita-kuuluu', fi: 'mitä kuuluu?', tr: { fa: 'حالت چطوره؟', en: 'how are you?' }, pos: 'phrase' },
      { id: 'hyvaa', fi: 'hyvää', tr: { fa: 'خوب', en: 'good' }, pos: 'adj' },
      { id: 'entä', fi: 'entä sinulle?', tr: { fa: 'تو چطور؟', en: 'and you?' }, pos: 'phrase' },
      { id: 'anteeksi', fi: 'anteeksi', tr: { fa: 'ببخشید', en: 'sorry / excuse me' }, pos: 'phrase' },
      { id: 'ole-hyva', fi: 'ole hyvä', tr: { fa: 'بفرمایید / خواهش می‌کنم', en: "here you go / you're welcome" }, pos: 'phrase' },
      { id: 'kiitos-paljon', fi: 'kiitos paljon', tr: { fa: 'خیلی ممنون', en: 'thanks a lot' }, pos: 'phrase' },
      { id: 'ei', fi: 'ei', tr: { fa: 'نه', en: 'no' }, pos: 'adv' },
      { id: 'ihan-hyvin', fi: 'ihan hyvin', tr: { fa: 'نسبتاً خوب', en: 'quite well' }, pos: 'phrase' },
    ],
    sentences: [
      { id: 's1', fi: 'Mitä kuuluu?', tr: { fa: 'حالت چطوره؟', en: 'How are you?' }, spoken: 'Mitä kuuluu?' },
      { id: 's2', fi: 'Hyvää, kiitos. Entä sinulle?', tr: { fa: 'خوبم، ممنون. تو چطور؟', en: 'Good, thanks. And you?' }, spoken: 'Hyvää, kiitti. Entä sulle?' },
      { id: 's3', fi: 'Ihan hyvin, kiitos.', tr: { fa: 'نسبتاً خوبم، ممنون.', en: 'Quite well, thanks.' } },
      { id: 's4', fi: 'Anteeksi!', tr: { fa: 'ببخشید!', en: 'Sorry! / Excuse me!' } },
      { id: 's5', fi: 'Kiitos paljon! – Ole hyvä!', tr: { fa: 'خیلی ممنون! – خواهش می‌کنم!', en: "Thanks a lot! – You're welcome!" } },
      { id: 's6', fi: 'Ei kiitos.', tr: { fa: 'نه، ممنون.', en: 'No, thank you.' } },
    ],
    grammar: [
      {
        title: { fa: '«ole hyvä» دو معنی دارد', en: '"ole hyvä" has two meanings' },
        body: {
          fa: 'وقتی چیزی به کسی می‌دهید، می‌گویید «Ole hyvä» یعنی «بفرمایید». وقتی کسی از شما تشکر می‌کند هم همین را می‌گویید، یعنی «خواهش می‌کنم». در فنلاند «Mitä kuuluu?» سؤال واقعی است و معمولاً کوتاه و صادقانه جواب می‌دهند.',
          en: 'When you hand something to someone, say "Ole hyvä" (here you go). It is also the reply to thanks (you\'re welcome). In Finland "Mitä kuuluu?" is a real question, usually answered briefly and honestly.',
        },
      },
    ],
    gaps: [
      { sentenceId: 's1', answer: 'kuuluu', distractors: ['kuulu', 'kuuluun', 'kiitos'] },
      { sentenceId: 's6', answer: 'Ei', distractors: ['Kyllä', 'Ole', 'Moi'] },
      { sentenceId: 's3', answer: 'hyvin', distractors: ['hyvää', 'hyvä', 'paljon'] },
    ],
  },

  // ───────────── Unit 2: introducing yourself ─────────────
  {
    id: 'u2-name',
    level: 'A1',
    titleFi: 'Minä olen…',
    title: { fa: 'اسم من…', en: 'My name is…' },
    goal: {
      fa: 'خودتان را معرفی کنید و اسم کسی را بپرسید.',
      en: 'Introduce yourself and ask someone’s name.',
    },
    words: [
      { id: 'mina', fi: 'minä', tr: { fa: 'من', en: 'I' }, pos: 'pron' },
      { id: 'sina', fi: 'sinä', tr: { fa: 'تو', en: 'you' }, pos: 'pron' },
      { id: 'han', fi: 'hän', tr: { fa: 'او', en: 'he / she' }, pos: 'pron' },
      { id: 'olla', fi: 'olla', tr: { fa: 'بودن', en: 'to be' }, pos: 'verb' },
      { id: 'nimi', fi: 'nimi', tr: { fa: 'اسم', en: 'name' }, pos: 'noun' },
      { id: 'mika', fi: 'mikä?', tr: { fa: 'چه؟ چی؟', en: 'what?' }, pos: 'pron' },
      { id: 'kuka', fi: 'kuka?', tr: { fa: 'چه کسی؟', en: 'who?' }, pos: 'pron' },
      { id: 'hauska-tutustua', fi: 'hauska tutustua', tr: { fa: 'از آشنایی‌ات خوشحالم', en: 'nice to meet you' }, pos: 'phrase' },
    ],
    sentences: [
      { id: 's1', fi: 'Minä olen Sara.', tr: { fa: 'من سارا هستم.', en: 'I am Sara.' }, spoken: 'Mä oon Sara.' },
      { id: 's2', fi: 'Mikä sinun nimesi on?', tr: { fa: 'اسم تو چیست؟', en: 'What is your name?' }, spoken: 'Mikä sun nimi on?' },
      { id: 's3', fi: 'Minun nimeni on Ali.', tr: { fa: 'اسم من علی است.', en: 'My name is Ali.' }, spoken: 'Mun nimi on Ali.' },
      { id: 's4', fi: 'Kuka hän on?', tr: { fa: 'او کیست؟', en: 'Who is he / she?' }, spoken: 'Kuka se on?' },
      { id: 's5', fi: 'Hän on Mari.', tr: { fa: 'او ماری است.', en: 'She is Mari.' }, spoken: 'Se on Mari.' },
      { id: 's6', fi: 'Hauska tutustua!', tr: { fa: 'از آشنایی‌ات خوشحالم!', en: 'Nice to meet you!' } },
    ],
    grammar: [
      {
        title: { fa: 'فعل olla (بودن)', en: 'The verb olla (to be)' },
        body: {
          fa: 'آخر فعل فنلاندی مثل فارسی با فاعل عوض می‌شود: «هستم، هستی، هست». برای همین ضمیر را می‌شود انداخت: «Olen Sara» یعنی «سارا هستم». «hän» هم برای مرد است و هم برای زن. در گفتار روزمره به‌جای hän اغلب «se» می‌گویند.',
          en: 'Like in Persian, the verb ending changes with the subject, so the pronoun can be dropped: "Olen Sara" = "I am Sara". "hän" means both he and she; in everyday speech people often say "se" instead.',
        },
        table: [
          { fi: 'minä olen', tr: { fa: 'من هستم', en: 'I am' } },
          { fi: 'sinä olet', tr: { fa: 'تو هستی', en: 'you are' } },
          { fi: 'hän on', tr: { fa: 'او هست', en: 'he / she is' } },
          { fi: 'me olemme', tr: { fa: 'ما هستیم', en: 'we are' } },
          { fi: 'te olette', tr: { fa: 'شما هستید', en: 'you (pl.) are' } },
          { fi: 'he ovat', tr: { fa: 'آن‌ها هستند', en: 'they are' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's1', answer: 'olen', distractors: ['olet', 'on', 'ovat'] },
      { sentenceId: 's5', answer: 'on', distractors: ['olen', 'olet', 'olemme'] },
      { sentenceId: 's4', answer: 'Kuka', distractors: ['Mikä', 'Mistä', 'Missä'] },
    ],
  },
  {
    id: 'u2-from',
    level: 'A1',
    titleFi: 'Mistä sinä olet?',
    title: { fa: 'اهل کجایی؟', en: 'Where are you from?' },
    goal: {
      fa: 'بگویید اهل کجا هستید و بپرسید دیگری اهل کجاست.',
      en: 'Say where you are from and ask where others are from.',
    },
    words: [
      { id: 'mista', fi: 'mistä?', tr: { fa: 'از کجا؟', en: 'where from?' }, pos: 'adv' },
      { id: 'maa', fi: 'maa', tr: { fa: 'کشور', en: 'country' }, pos: 'noun' },
      { id: 'iran', fi: 'Iran', tr: { fa: 'ایران', en: 'Iran' }, pos: 'noun' },
      { id: 'afganistan', fi: 'Afganistan', tr: { fa: 'افغانستان', en: 'Afghanistan' }, pos: 'noun' },
      { id: 'suomi', fi: 'Suomi', tr: { fa: 'فنلاند', en: 'Finland' }, pos: 'noun' },
      { id: 'kotoisin', fi: 'kotoisin', tr: { fa: 'اهل (جایی)', en: 'originally from' }, pos: 'adv' },
      { id: 'iranilainen', fi: 'iranilainen', tr: { fa: 'ایرانی', en: 'Iranian' }, pos: 'adj' },
      { id: 'suomalainen', fi: 'suomalainen', tr: { fa: 'فنلاندی', en: 'Finnish (person)' }, pos: 'adj' },
    ],
    sentences: [
      { id: 's1', fi: 'Mistä sinä olet?', tr: { fa: 'تو اهل کجایی؟', en: 'Where are you from?' }, spoken: 'Mistä sä oot?' },
      { id: 's2', fi: 'Minä olen Iranista.', tr: { fa: 'من اهل ایرانم.', en: 'I am from Iran.' }, spoken: 'Mä oon Iranista.' },
      { id: 's3', fi: 'Olen kotoisin Afganistanista.', tr: { fa: 'اهل افغانستان هستم.', en: 'I am originally from Afghanistan.' } },
      { id: 's4', fi: 'Minä olen iranilainen.', tr: { fa: 'من ایرانی هستم.', en: 'I am Iranian.' }, spoken: 'Mä oon iranilainen.' },
      { id: 's5', fi: 'Hän on suomalainen.', tr: { fa: 'او فنلاندی است.', en: 'He / she is Finnish.' } },
      { id: 's6', fi: 'Mikä maa?', tr: { fa: 'کدام کشور؟', en: 'Which country?' } },
    ],
    grammar: [
      {
        title: { fa: '«از جایی»: پسوند ‎-sta/-stä', en: '"From somewhere": the ending -sta/-stä' },
        body: {
          fa: 'فنلاندی به‌جای حرف اضافه‌ی «از»، به آخر اسم پسوند می‌چسباند: Iran ← Iranista (از ایران). اگر کلمه ä، ö یا y داشته باشد، ‎-stä می‌آید، وگرنه ‎-sta. اسم ملیت‌ها در فنلاندی با حرف کوچک نوشته می‌شود: iranilainen.',
          en: 'Instead of a word for "from", Finnish adds an ending: Iran → Iranista (from Iran). Words with ä, ö or y take -stä, others -sta. Nationalities are written with a small letter: iranilainen.',
        },
        table: [
          { fi: 'Iran → Iranista', tr: { fa: 'از ایران', en: 'from Iran' } },
          { fi: 'Afganistan → Afganistanista', tr: { fa: 'از افغانستان', en: 'from Afghanistan' } },
          { fi: 'Suomi → Suomesta', tr: { fa: 'از فنلاند', en: 'from Finland' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's2', answer: 'Iranista', distractors: ['Iran', 'Iranissa', 'Iraniin'] },
      { sentenceId: 's1', answer: 'Mistä', distractors: ['Missä', 'Mikä', 'Kuka'] },
      { sentenceId: 's5', answer: 'suomalainen', distractors: ['Suomi', 'Suomesta', 'suomea'] },
    ],
  },
  {
    id: 'u2-live',
    level: 'A1',
    titleFi: 'Asun Helsingissä',
    title: { fa: 'کجا زندگی می‌کنی؟ چه زبانی بلدی؟', en: 'Where do you live? What do you speak?' },
    goal: {
      fa: 'بگویید کجا زندگی می‌کنید و چه زبان‌هایی صحبت می‌کنید.',
      en: 'Say where you live and which languages you speak.',
    },
    words: [
      { id: 'missa', fi: 'missä?', tr: { fa: 'کجا؟', en: 'where?' }, pos: 'adv' },
      { id: 'asua', fi: 'asua', tr: { fa: 'زندگی کردن، ساکن بودن', en: 'to live' }, pos: 'verb' },
      { id: 'puhua', fi: 'puhua', tr: { fa: 'صحبت کردن', en: 'to speak' }, pos: 'verb' },
      { id: 'suomi-kieli', fi: 'suomi', tr: { fa: 'زبان فنلاندی', en: 'Finnish (language)' }, pos: 'noun' },
      { id: 'persia', fi: 'persia', tr: { fa: 'زبان فارسی', en: 'Persian (language)' }, pos: 'noun' },
      { id: 'englanti', fi: 'englanti', tr: { fa: 'زبان انگلیسی', en: 'English (language)' }, pos: 'noun' },
      { id: 'vahan', fi: 'vähän', tr: { fa: 'کمی', en: 'a little' }, pos: 'adv' },
      { id: 'ja', fi: 'ja', tr: { fa: 'و', en: 'and' }, pos: 'phrase' },
    ],
    sentences: [
      { id: 's1', fi: 'Missä sinä asut?', tr: { fa: 'کجا زندگی می‌کنی؟', en: 'Where do you live?' }, spoken: 'Missä sä asut?' },
      { id: 's2', fi: 'Asun Helsingissä.', tr: { fa: 'در هلسینکی زندگی می‌کنم.', en: 'I live in Helsinki.' }, spoken: 'Mä asun Stadissa.' },
      { id: 's3', fi: 'Asun Espoossa.', tr: { fa: 'در اسپو زندگی می‌کنم.', en: 'I live in Espoo.' } },
      { id: 's4', fi: 'Puhutko suomea?', tr: { fa: 'فنلاندی صحبت می‌کنی؟', en: 'Do you speak Finnish?' }, spoken: 'Puhuksä suomee?' },
      { id: 's5', fi: 'Puhun vähän suomea.', tr: { fa: 'کمی فنلاندی صحبت می‌کنم.', en: 'I speak a little Finnish.' }, spoken: 'Mä puhun vähän suomee.' },
      { id: 's6', fi: 'Puhun persiaa ja englantia.', tr: { fa: 'فارسی و انگلیسی صحبت می‌کنم.', en: 'I speak Persian and English.' } },
    ],
    grammar: [
      {
        title: { fa: 'پایان فعل: ‎-n برای «من»، ‎-t برای «تو»', en: 'Verb endings: -n for "I", -t for "you"' },
        body: {
          fa: 'مثل «ـَم» و «ـی» در فارسی، فعل فنلاندی هم برای «من» ‎-n می‌گیرد و برای «تو» ‎-t: asun (زندگی می‌کنم)، asut (زندگی می‌کنی). برای سؤال بله/نه، ‎-ko یا ‎-kö به فعل می‌چسبد: Puhutko? (صحبت می‌کنی؟). برای «در شهری» هم پسوند ‎-ssa/-ssä می‌آید: Espoossa. شکل Helsingissä را فعلاً به‌عنوان یک عبارت حفظ کنید.',
          en: 'Like Persian, verbs take an ending for the person: -n for "I", -t for "you": asun (I live), asut (you live). For a yes/no question add -ko/-kö to the verb: Puhutko? (Do you speak?). "In a city" takes -ssa/-ssä: Espoossa. Learn Helsingissä as a fixed phrase for now.',
        },
        table: [
          { fi: 'asun – asut', tr: { fa: 'زندگی می‌کنم – زندگی می‌کنی', en: 'I live – you live' } },
          { fi: 'puhun – puhut', tr: { fa: 'صحبت می‌کنم – صحبت می‌کنی', en: 'I speak – you speak' } },
          { fi: 'puhutko?', tr: { fa: 'صحبت می‌کنی؟', en: 'do you speak?' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's5', answer: 'Puhun', distractors: ['Puhut', 'Puhua', 'Puhutko'] },
      { sentenceId: 's1', answer: 'asut', distractors: ['asun', 'asua', 'asuu'] },
      { sentenceId: 's3', answer: 'Espoossa', distractors: ['Espoo', 'Espoosta', 'Espooseen'] },
    ],
  },

  // ───────────── Unit 3: numbers and age ─────────────
  {
    id: 'u3-numbers',
    level: 'A1',
    titleFi: 'Numerot 0–10',
    title: { fa: 'عددهای ۰ تا ۱۰', en: 'Numbers 0–10' },
    goal: {
      fa: 'عددهای ۰ تا ۱۰ را بگویید و شماره تلفن را رقم‌به‌رقم بخوانید.',
      en: 'Say the numbers 0–10 and read a phone number digit by digit.',
    },
    words: [
      { id: 'nolla', fi: 'nolla', tr: { fa: 'صفر', en: 'zero' }, pos: 'num' },
      { id: 'yksi', fi: 'yksi', tr: { fa: 'یک', en: 'one' }, pos: 'num' },
      { id: 'kaksi', fi: 'kaksi', tr: { fa: 'دو', en: 'two' }, pos: 'num' },
      { id: 'kolme', fi: 'kolme', tr: { fa: 'سه', en: 'three' }, pos: 'num' },
      { id: 'nelja', fi: 'neljä', tr: { fa: 'چهار', en: 'four' }, pos: 'num' },
      { id: 'viisi', fi: 'viisi', tr: { fa: 'پنج', en: 'five' }, pos: 'num' },
      { id: 'kuusi', fi: 'kuusi', tr: { fa: 'شش', en: 'six' }, pos: 'num' },
      { id: 'seitseman', fi: 'seitsemän', tr: { fa: 'هفت', en: 'seven' }, pos: 'num' },
      { id: 'kahdeksan', fi: 'kahdeksan', tr: { fa: 'هشت', en: 'eight' }, pos: 'num' },
      { id: 'yhdeksan', fi: 'yhdeksän', tr: { fa: 'نه', en: 'nine' }, pos: 'num' },
      { id: 'kymmenen', fi: 'kymmenen', tr: { fa: 'ده', en: 'ten' }, pos: 'num' },
    ],
    sentences: [
      { id: 's1', fi: 'Yksi, kaksi, kolme.', tr: { fa: 'یک، دو، سه.', en: 'One, two, three.' } },
      { id: 's2', fi: 'Numero viisi, kiitos.', tr: { fa: 'شماره‌ی پنج، لطفاً.', en: 'Number five, please.' } },
      { id: 's3', fi: 'Minulla on kaksi lasta.', tr: { fa: 'دو بچه دارم.', en: 'I have two children.' }, spoken: 'Mul on kaks lasta.' },
      { id: 's4', fi: 'Bussi numero seitsemän.', tr: { fa: 'اتوبوس شماره‌ی هفت.', en: 'Bus number seven.' } },
      { id: 's5', fi: 'Nolla neljä nolla, yksi kaksi kolme.', tr: { fa: 'صفر چهار صفر، یک دو سه.', en: 'Zero four zero, one two three.' } },
    ],
    grammar: [
      {
        title: { fa: 'شماره تلفن رقم‌به‌رقم', en: 'Phone numbers, digit by digit' },
        body: {
          fa: 'در فنلاند شماره تلفن را معمولاً رقم‌به‌رقم می‌خوانند: ‎040 = nolla neljä nolla. در گفتار روزمره عددها کوتاه می‌شوند: yks، kaks، kuus، seittemän، kaheksan، yheksän.',
          en: 'Finns usually read phone numbers digit by digit: 040 = nolla neljä nolla. In everyday speech numbers get shorter: yks, kaks, kuus, seittemän, kaheksan, yheksän.',
        },
        table: [
          { fi: 'yksi → yks', tr: { fa: 'یک (گفتاری)', en: 'one (spoken)' } },
          { fi: 'kaksi → kaks', tr: { fa: 'دو (گفتاری)', en: 'two (spoken)' } },
          { fi: 'kahdeksan → kaheksan', tr: { fa: 'هشت (گفتاری)', en: 'eight (spoken)' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's2', answer: 'viisi', distractors: ['viis', 'kuusi', 'yksi'] },
      { sentenceId: 's4', answer: 'seitsemän', distractors: ['seitsemä', 'kahdeksan', 'yhdeksän'] },
      { sentenceId: 's1', answer: 'kolme', distractors: ['kolmen', 'neljä', 'nolla'] },
    ],
  },
  {
    id: 'u3-age',
    level: 'A1',
    titleFi: 'Kuinka vanha?',
    title: { fa: 'عددهای بزرگ‌تر و سن', en: 'Bigger numbers and age' },
    goal: {
      fa: 'عددهای ۱۱ تا ۱۰۰ را بسازید و سن‌تان را بگویید.',
      en: 'Build the numbers 11–100 and say your age.',
    },
    words: [
      { id: 'yksitoista', fi: 'yksitoista', tr: { fa: 'یازده', en: 'eleven' }, pos: 'num' },
      { id: 'kaksitoista', fi: 'kaksitoista', tr: { fa: 'دوازده', en: 'twelve' }, pos: 'num' },
      { id: 'kaksikymmenta', fi: 'kaksikymmentä', tr: { fa: 'بیست', en: 'twenty' }, pos: 'num' },
      { id: 'kolmekymmenta', fi: 'kolmekymmentä', tr: { fa: 'سی', en: 'thirty' }, pos: 'num' },
      { id: 'sata', fi: 'sata', tr: { fa: 'صد', en: 'hundred' }, pos: 'num' },
      { id: 'vuosi', fi: 'vuosi', tr: { fa: 'سال', en: 'year' }, pos: 'noun' },
      { id: 'vanha', fi: 'vanha', tr: { fa: 'پیر، قدیمی (در سن: ساله)', en: 'old' }, pos: 'adj' },
      { id: 'kuinka', fi: 'kuinka?', tr: { fa: 'چقدر؟ چطور؟', en: 'how?' }, pos: 'adv' },
    ],
    sentences: [
      { id: 's1', fi: 'Kuinka vanha sinä olet?', tr: { fa: 'چند سالته؟', en: 'How old are you?' }, spoken: 'Kuinka vanha sä oot?' },
      { id: 's2', fi: 'Olen kolmekymmentäkaksi vuotta vanha.', tr: { fa: 'سی‌ودو سالمه.', en: 'I am thirty-two years old.' } },
      { id: 's3', fi: 'Olen 32-vuotias.', tr: { fa: 'سی‌ودو ساله هستم.', en: 'I am 32.' } },
      { id: 's4', fi: 'Poika on kaksitoista vuotta vanha.', tr: { fa: 'پسر دوازده سالشه.', en: 'The boy is twelve years old.' } },
      { id: 's5', fi: 'Sata euroa.', tr: { fa: 'صد یورو.', en: 'A hundred euros.' } },
    ],
    grammar: [
      {
        title: { fa: 'ساختن عددها', en: 'Building numbers' },
        body: {
          fa: '۱۱ تا ۱۹: عدد + toista (yksitoista = ۱۱). دهگان‌ها: عدد + kymmentä (kaksikymmentä = ۲۰). بقیه را پشت هم می‌چسبانیم: ۲۵ = kaksikymmentäviisi. برای سن بعد از عدد «vuotta» می‌آید، نه «vuosi»: kaksi vuotta (دو سال).',
          en: '11–19: number + toista (yksitoista = 11). Tens: number + kymmentä (kaksikymmentä = 20). Then join them: 25 = kaksikymmentäviisi. After a number, "year" becomes "vuotta": kaksi vuotta (two years).',
        },
        table: [
          { fi: 'yksitoista', tr: { fa: '۱۱', en: '11' } },
          { fi: 'kaksikymmentä', tr: { fa: '۲۰', en: '20' } },
          { fi: 'kaksikymmentäviisi', tr: { fa: '۲۵', en: '25' } },
          { fi: 'neljäkymmentä', tr: { fa: '۴۰', en: '40' } },
          { fi: 'sata', tr: { fa: '۱۰۰', en: '100' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's1', answer: 'vanha', distractors: ['vuosi', 'paljon', 'kuinka'] },
      { sentenceId: 's4', answer: 'vuotta', distractors: ['vuosi', 'vuoden', 'vuonna'] },
      { sentenceId: 's5', answer: 'Sata', distractors: ['Kymmenen', 'Satta', 'Sataa'] },
    ],
  },
  {
    id: 'u3-form',
    level: 'A1',
    titleFi: 'Lomake',
    title: { fa: 'پر کردن فرم: اسم، تلفن، آدرس', en: 'Filling in a form: name, phone, address' },
    goal: {
      fa: 'به سؤال‌های یک فرم جواب بدهید: نام، نام خانوادگی، تلفن و آدرس.',
      en: 'Answer form questions: first name, surname, phone and address.',
    },
    words: [
      { id: 'etunimi', fi: 'etunimi', tr: { fa: 'نام کوچک', en: 'first name' }, pos: 'noun' },
      { id: 'sukunimi', fi: 'sukunimi', tr: { fa: 'نام خانوادگی', en: 'surname' }, pos: 'noun' },
      { id: 'puhelinnumero', fi: 'puhelinnumero', tr: { fa: 'شماره تلفن', en: 'phone number' }, pos: 'noun' },
      { id: 'osoite', fi: 'osoite', tr: { fa: 'آدرس', en: 'address' }, pos: 'noun' },
      { id: 'sahkoposti', fi: 'sähköposti', tr: { fa: 'ایمیل', en: 'email' }, pos: 'noun' },
      { id: 'lomake', fi: 'lomake', tr: { fa: 'فرم', en: 'form' }, pos: 'noun' },
      { id: 'kirjoittaa', fi: 'kirjoittaa', tr: { fa: 'نوشتن', en: 'to write' }, pos: 'verb' },
      { id: 'tassa', fi: 'tässä', tr: { fa: 'اینجا (همین‌جا)', en: 'here' }, pos: 'adv' },
    ],
    sentences: [
      { id: 's1', fi: 'Mikä on sinun sukunimesi?', tr: { fa: 'نام خانوادگی‌ات چیست؟', en: 'What is your surname?' }, spoken: 'Mikä sun sukunimi on?' },
      { id: 's2', fi: 'Sukunimeni on Ahmadi.', tr: { fa: 'نام خانوادگی‌ام احمدی است.', en: 'My surname is Ahmadi.' } },
      { id: 's3', fi: 'Mikä on puhelinnumerosi?', tr: { fa: 'شماره تلفنت چند است؟', en: 'What is your phone number?' } },
      { id: 's4', fi: 'Osoitteeni on Kotikatu 5.', tr: { fa: 'آدرسم کوتیکاتو ۵ است.', en: 'My address is Kotikatu 5.' } },
      { id: 's5', fi: 'Kirjoita tähän, kiitos.', tr: { fa: 'لطفاً اینجا بنویس.', en: 'Please write here.' } },
      { id: 's6', fi: 'Tässä on lomake.', tr: { fa: 'این فرم است (بفرمایید فرم).', en: 'Here is the form.' } },
    ],
    grammar: [
      {
        title: { fa: '«ـَم» فنلاندی: پسوند ‎-ni', en: '"My": the ending -ni' },
        body: {
          fa: 'مثل «اسمم» در فارسی، فنلاندی هم «مال من» را با پسوند ‎-ni نشان می‌دهد: nimeni (اسمم)، osoitteeni (آدرسم). برای «مال تو» پسوند ‎-si می‌آید: nimesi (اسمت). در گفتار به‌جای این پسوندها می‌گویند «mun nimi» و «sun nimi».',
          en: 'Finnish marks "my" with the ending -ni: nimeni (my name), osoitteeni (my address). "Your" is -si: nimesi. In speech people say "mun nimi" and "sun nimi" instead.',
        },
        table: [
          { fi: 'nimi → nimeni', tr: { fa: 'اسم ← اسمم', en: 'name → my name' } },
          { fi: 'nimi → nimesi', tr: { fa: 'اسم ← اسمت', en: 'name → your name' } },
          { fi: 'osoite → osoitteeni', tr: { fa: 'آدرس ← آدرسم', en: 'address → my address' } },
        ],
      },
    ],
    gaps: [
      { sentenceId: 's2', answer: 'Sukunimeni', distractors: ['Sukunimi', 'Sukunimesi', 'Etunimi'] },
      { sentenceId: 's3', answer: 'puhelinnumerosi', distractors: ['puhelinnumeroni', 'puhelinnumero', 'osoitteesi'] },
      { sentenceId: 's6', answer: 'lomake', distractors: ['lomaketta', 'osoite', 'nimi'] },
    ],
  },
];
