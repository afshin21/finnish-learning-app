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
