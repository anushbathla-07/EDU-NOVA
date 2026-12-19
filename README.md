# EDU NOVA

A React + Vite starter website for the EDU NOVA student and teacher learning platform.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## What's included
- Premium teal/turquoise landing page inspired by the supplied visual reference
- Student / Teacher role selection
- Login and registration UI (front-end demo only)
- Separate student and teacher dashboard layouts
- Student modules: AI assistant, question paper maker/checker, progress, focus timer, tasks, videos, quizzes
- Teacher modules: question paper maker/checker, class tools (ephemeral UI concept), assignments and review
- Responsive layouts and reusable components

## Important integration notes
This is a front-end prototype scaffold. Authentication, database persistence, teacher verification,
AI generation, answer evaluation, YouTube search, offline AI, and cloud progress tracking are not
connected yet. Connect those through a secure backend.

**OpenRouter security:** Do not put an OpenRouter API key in `VITE_*` variables or browser code.
Create a backend endpoint (for example `POST /api/ai/chat`) and store the key in the backend `.env`.

The focus timer can track a session while this page is open. A browser website cannot silently
turn on the device's system-wide Do Not Disturb setting. The UI provides a reminder before starting.

The optional class feature is designed as temporary session UI. Do not persist class rosters or class
history if you want the no-class-records behavior discussed in the project requirements.

## Suggested next integrations
1. Backend: Node.js + Express
2. Authentication and database: Supabase Auth + PostgreSQL
3. AI: backend proxy to OpenRouter
4. Offline assistant: local model runtime / companion app integration (browser-only access is limited)
5. YouTube: use an approved YouTube search integration or link users to YouTube search.
