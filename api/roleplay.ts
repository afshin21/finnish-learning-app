/**
 * Vercel serverless function: AI role-play partner and "how do I say it?" helper.
 *
 * Needs the ANTHROPIC_API_KEY environment variable in the Vercel project settings.
 * ANTHROPIC_MODEL can override the model.
 */
import Anthropic from '@anthropic-ai/sdk';

const MODEL = process.env.ANTHROPIC_MODEL ?? 'claude-opus-5-6';
const MAX_TURNS = 40;
const MAX_TEXT = 600;

const client = new Anthropic();

type Lang = 'fa' | 'en';
type Turn = { role: 'user' | 'assistant'; text: string };

type ChatBody = {
  mode: 'chat';
  lang: Lang;
  persona: { name: string; brief: string; opening: string };
  task: string;
  /** Words the learner got wrong before; the persona should give chances to use them. */
  weakWords?: string[];
  /** Finnish words the learner has been taught so far. When given, the persona sticks to them. */
  vocab?: string[];
  history: Turn[];
};

type SayBody = { mode: 'say'; lang: Lang; text: string };

const LANG_NAME: Record<Lang, string> = { fa: 'Persian (Farsi)', en: 'English' };

const str = { type: 'string' } as const;
const tr = { type: 'object', properties: { fi: str, tr: str }, required: ['fi', 'tr'], additionalProperties: false } as const;

const chatSchema = {
  type: 'object',
  properties: {
    reply_fi: str,
    reply_tr: str,
    correction: {
      type: 'object',
      properties: {
        has_error: { type: 'boolean' },
        better_fi: str,
        better_tr: str,
        spoken_fi: str,
        explanation: str,
      },
      required: ['has_error', 'better_fi', 'better_tr', 'spoken_fi', 'explanation'],
      additionalProperties: false,
    },
    suggestions: { type: 'array', items: tr },
    new_words: { type: 'array', items: tr },
    task_done: { type: 'boolean' },
  },
  required: ['reply_fi', 'reply_tr', 'correction', 'suggestions', 'new_words', 'task_done'],
  additionalProperties: false,
} as const;

const saySchema = {
  type: 'object',
  properties: { formal_fi: str, spoken_fi: str, note: str },
  required: ['formal_fi', 'spoken_fi', 'note'],
  additionalProperties: false,
} as const;

function chatSystem(b: ChatBody) {
  const l = LANG_NAME[b.lang];
  return [
    'You are the conversation partner in a Finnish learning app for immigrants living in Finland. The learner is a beginner (CEFR A1) whose language is ' + l + '.',
    '',
    'Your character: ' + b.persona.brief,
    'You already opened the conversation with: "' + b.persona.opening + '"',
    "The learner's task: " + b.task,
    b.weakWords?.length
      ? 'The learner made mistakes with these words in an earlier visit. Naturally give them chances to use them again: ' + b.weakWords.join(', ')
      : '',
    b.vocab?.length
      ? 'The learner is an absolute beginner and has only learned these words so far: ' +
        b.vocab.slice(0, 300).join(', ') +
        '. Build your sentences from these words and their simple forms, plus names, numbers and "kiitos". Keep every sentence to at most 6 words. If you must use a new word, use only one and make its meaning obvious.'
      : '',
    '',
    'Rules for reply_fi:',
    '- Stay in character. Speak standard Finnish (kirjakieli) at A1 level: one or two short sentences, common words, present tense.',
    '- Ask one question at a time and keep the conversation moving toward the task.',
    '- If the learner writes in ' + l + ' or English, or makes mistakes, do not break character: answer in simple Finnish as a patient Finnish speaker would.',
    '- When the task is complete and the learner says goodbye, close the conversation politely and set task_done to true.',
    '',
    'Other fields (these are shown to the learner as coaching, in ' + l + '):',
    '- reply_tr: a natural ' + l + ' translation of reply_fi.',
    "- correction: judge only the learner's LAST message. If it has a real error or is not in Finnish, set has_error true, give better_fi (correct standard Finnish for what they meant), better_tr (its " + l + " translation), spoken_fi (the everyday spoken Finnish version, puhekieli), and explanation (one or two short sentences in " + l + ' explaining the main rule). If it is correct, set has_error false, better_fi to a more natural version or the same sentence, better_tr to its translation, spoken_fi to its spoken version, and explanation to a short word of praise in ' + l + '. For the first turn with no learner message, has_error false and empty strings.',
    '- suggestions: 2 short Finnish sentences the learner could say next, each with a ' + l + ' translation.',
    '- new_words: up to 3 words from reply_fi that an A1 learner may not know, in dictionary form, with ' + l + ' meanings.',
  ]
    .filter((x) => x !== undefined)
    .join('\n');
}

function saySystem(lang: Lang) {
  const l = LANG_NAME[lang];
  return (
    'You help immigrants in Finland say things in Finnish. The user writes a sentence in ' + l + ' (or English) that they want to say. ' +
    'Give formal_fi: correct, simple standard Finnish; spoken_fi: how people actually say it in everyday spoken Finnish (puhekieli); ' +
    'note: one short tip in ' + l + ' about a word or grammar point in the sentence.'
  );
}

const clip = (s: unknown) => String(s ?? '').slice(0, MAX_TEXT);

async function ask(system: string, messages: Anthropic.Beta.BetaMessageParam[], schema: object) {
  const params = {
    model: MODEL,
    max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low', format: { type: 'json_schema', schema } },
    system,
    messages,
  };
  // `fallbacks` may be newer than the installed SDK's types.
  const res = await client.beta.messages.create(params as unknown as Anthropic.Beta.MessageCreateParamsNonStreaming);
  if (res.stop_reason !== 'end_turn') throw new Error('stop:' + res.stop_reason);
  const text = res.content.find((b) => b.type === 'text');
  if (!text || text.type !== 'text') throw new Error('no text');
  return JSON.parse(text.text);
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

export async function POST(request: Request): Promise<Response> {
  if (!process.env.ANTHROPIC_API_KEY) return json({ error: 'not_configured' }, 503);
  let body: ChatBody | SayBody;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  const lang: Lang = body.lang === 'en' ? 'en' : 'fa';

  try {
    if (body.mode === 'say') {
      const out = await ask(saySystem(lang), [{ role: 'user', content: clip(body.text) }], saySchema);
      return json(out);
    }
    if (body.mode === 'chat') {
      const history = (body.history ?? []).slice(-MAX_TURNS);
      if (!history.length || history[history.length - 1].role !== 'user') return json({ error: 'bad_request' }, 400);
      // The opening line is already in the system prompt; the API needs a user turn first.
      const messages: Anthropic.Beta.BetaMessageParam[] = history.map((t) => ({ role: t.role, content: clip(t.text) || '...' }));
      while (messages.length && messages[0].role !== 'user') messages.shift();
      const out = await ask(chatSystem({ ...body, lang }), messages, chatSchema);
      return json(out);
    }
    return json({ error: 'bad_request' }, 400);
  } catch (e) {
    console.error('roleplay error', e);
    return json({ error: 'ai_failed' }, 502);
  }
}
