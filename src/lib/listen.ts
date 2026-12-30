/**
 * Speech-to-text for Finnish using the browser's Web Speech API.
 * Works in Chrome (Android and desktop) and Safari; returns null where unsupported.
 */
type Recognizer = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: unknown) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

const Ctor = (): (new () => Recognizer) | null => {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null) as (new () => Recognizer) | null;
};

export const canListen = () => Ctor() !== null;

/** Listens once in Finnish. Resolves with the transcript, or '' if nothing was heard. */
export function listenFi(): { promise: Promise<string>; stop: () => void } {
  const C = Ctor();
  if (!C) return { promise: Promise.resolve(''), stop: () => {} };
  const r = new C();
  r.lang = 'fi-FI';
  r.interimResults = false;
  r.maxAlternatives = 1;
  let text = '';
  const promise = new Promise<string>((resolve) => {
    r.onresult = (e) => {
      text = Array.from(e.results).map((x) => x[0]?.transcript ?? '').join(' ').trim();
    };
    r.onerror = () => resolve(text);
    r.onend = () => resolve(text);
  });
  r.start();
  return { promise, stop: () => r.stop() };
}
