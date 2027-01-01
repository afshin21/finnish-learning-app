/**
 * Minimal analytics and feedback.
 *
 * - Events go to PostHog (EU cloud) when EXPO_PUBLIC_POSTHOG_KEY is set.
 * - Feedback is POSTed as JSON to EXPO_PUBLIC_FEEDBACK_URL when set
 *   (for example a Supabase REST endpoint or a form webhook).
 * Without keys, both are only logged to the console, so the app still works.
 */
const POSTHOG_KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.EXPO_PUBLIC_POSTHOG_HOST ?? 'https://eu.i.posthog.com';
const FEEDBACK_URL = process.env.EXPO_PUBLIC_FEEDBACK_URL;
const FEEDBACK_AUTH = process.env.EXPO_PUBLIC_FEEDBACK_AUTH;

let distinctId = 'anonymous';
export const identify = (id: string) => {
  distinctId = id;
};

export function track(event: string, properties: Record<string, unknown> = {}) {
  if (!POSTHOG_KEY) {
    console.log('[track]', event, properties);
    return;
  }
  fetch(`${POSTHOG_HOST}/capture/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: POSTHOG_KEY,
      event,
      distinct_id: distinctId,
      properties: { ...properties, app_version: 'pilot-0' },
      timestamp: new Date().toISOString(),
    }),
  }).catch(() => {});
}

export async function sendFeedback(payload: {
  screen: string;
  text: string;
  rating?: number;
  lang: string;
  /** 'feedback' (general) or 'report' (a problem in one exercise). */
  kind?: 'feedback' | 'report';
  /** For reports: which exercise it was and what the learner answered. */
  context?: Record<string, unknown>;
}): Promise<void> {
  track(payload.kind === 'report' ? 'exercise_reported' : 'feedback_sent', { screen: payload.screen, rating: payload.rating });
  const body = { ...payload, user_id: distinctId, created_at: new Date().toISOString() };
  if (!FEEDBACK_URL) {
    console.log('[feedback]', body);
    return;
  }
  // A Google Apps Script web app cannot answer a CORS preflight, so send it as plain text.
  const isAppsScript = FEEDBACK_URL.includes('script.google.com');
  const headers: Record<string, string> = { 'Content-Type': isAppsScript ? 'text/plain;charset=utf-8' : 'application/json' };
  if (FEEDBACK_AUTH) {
    headers.apikey = FEEDBACK_AUTH;
    headers.Authorization = `Bearer ${FEEDBACK_AUTH}`;
  }
  await fetch(FEEDBACK_URL, { method: 'POST', headers, body: JSON.stringify(body) }).catch(() => {});
}
