export type Lang = 'fa' | 'en';

export type Translated = { fa: string; en: string };

export type Word = {
  id: string;
  fi: string;
  tr: Translated;
  pos?: 'noun' | 'verb' | 'adj' | 'phrase' | 'pron' | 'adv' | 'num';
};

export type Sentence = {
  id: string;
  fi: string;
  tr: Translated;
  /** Optional spoken-Finnish (puhekieli) version of the sentence. */
  spoken?: string;
};

export type GrammarNote = {
  title: Translated;
  body: Translated;
  table?: { fi: string; tr: Translated }[];
};

/** A gap-fill item: the blank replaces `answer` inside sentence.fi. */
export type Gap = {
  sentenceId: string;
  answer: string;
  distractors: string[];
  /** Why the answer is right, shown when the learner picks a wrong option. */
  explain?: Translated;
};

export type Lesson = {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  title: Translated;
  titleFi: string;
  goal: Translated;
  words: Word[];
  sentences: Sentence[];
  grammar: GrammarNote[];
  gaps: Gap[];
};
