# Suomi – Finnish Step by Step (pilot)

Finnish learning app for Persian and English speakers. This is the first test version (lean startup MVP), built with Expo so the same code runs on the web, Android and iOS.

## What is in the pilot
- Language choice: Persian (right-to-left) or English interface
- 2 A1 lessons (`src/content/lessons.ts`): words, example sentences, spoken-Finnish versions and grammar notes
- Practice session per lesson: meaning, reverse, listening, gap-fill and word-order exercises; missed items come back at the end
- Spaced-repetition review of lesson words with FSRS (`ts-fsrs`), stored on the device
- Feedback button on every screen, optional PostHog analytics (see `.env.example`)
- Audio uses the device's Finnish text-to-speech for now

## Run
```bash
npm install
npm run web        # dev server
npx expo export --platform web   # static build in dist/
```

## Deploy (Vercel)
Import the repository in Vercel. `vercel.json` sets the build command and the `dist` output. Add the variables from `.env.example` in the Vercel project settings when the services exist.

## Content
All Finnish lines and translations must be reviewed by a fluent speaker before going to testers.

## AI conversation (Life-in-Finland simulator)

Each situation in `src/content/scenarios.ts` has a short lesson, an AI role-play and real-world missions.
The role-play calls the Vercel serverless function `api/roleplay.ts`, which uses the Claude API.

Setup on Vercel: Project → Settings → Environment Variables → add `ANTHROPIC_API_KEY`
(create a key at https://platform.claude.com). Optional: `ANTHROPIC_MODEL` to change the model
(default `claude-opus-5-6`). Without a key the rest of the app works and the conversation screen
says that AI is not switched on yet.

## Lesson content (Google Sheet is the source)

All lesson content lives in the `lessons` tab of the project Google Sheet (one row per item:
lesson title, goal, word, sentence, grammar note, grammar table row, gap exercise). The `guide`
tab explains every column. The `words` and `spoken` tabs get an automatic `lessons` column that
shows where each word is used, and `lessons!in_words` flags lesson words missing from `words`.

To update the app after editing the sheet:

1. In the sheet, open the `lessons` tab and use File > Download > CSV.
2. Replace `content/lessons.csv` with the downloaded file.
3. Run `npm run build:content`. It checks the rows (unknown kinds, gap answers that are not in
   their sentence, missing titles) and writes `src/content/lessons.generated.ts`.
4. Commit both files.

`npm run check:content` fails if the generated file is out of date. Never edit
`lessons.generated.ts` by hand.

## Onboarding and accounts

New learners answer a few questions first (`src/screens/Onboarding.tsx`): level, time in Finland,
reasons, daily minutes and best practice time. Answers are stored in `state.profile` and sent as
`onboarding_*` analytics events.

Accounts are optional and use Supabase Auth (`src/lib/auth.ts`, `src/screens/Account.tsx`).
They stay hidden until these Vercel env vars are set:

- `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`: from Supabase > Project settings > API.
- Email sign-in works with a 6-digit code. In Supabase > Authentication > Email templates > Magic link,
  include `{{ .Token }}` in the template so the email shows the code.
- Google: enable the Google provider in Supabase and add the site URL to Authentication > URL configuration.
- Phone: needs an SMS provider (e.g. Twilio) in Supabase; then set `EXPO_PUBLIC_AUTH_PHONE=1`.

Run `supabase/schema.sql` once in the Supabase SQL editor. It creates the `learners` table that
backs up each learner's progress and onboarding answers.
