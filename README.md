# Student Dashboard — Academic Tracking

This repository contains a full-stack Student Dashboard application built with React (Vite), Tailwind CSS, and Firebase (Authentication + Firestore). It implements a multi-phase development plan covering project setup, authentication, data entry, Firestore CRUD, and visualizations.

## Technology Stack
- Frontend: React 18 with Vite
- Styling: Tailwind CSS
- Backend: Firebase Authentication and Firestore (serverless)
- Charts: Recharts

## Quick start
1. Copy `.env.example` to `.env.local` and fill Firebase config values from your Firebase console.
2. Install dependencies:

   npm install

3. Run development server:

   npm run dev

Open http://localhost:5173 (or the port Vite reports).

## Project Structure
- `src/firebase` — Firebase initialization and Firestore helper functions
- `src/context` — AuthContext for global auth state
- `src/components` — Reusable UI components (Layout, Modal, Charts)
- `src/pages` — Route pages (Login, Signup, Dashboard)

## Progress Log / Features Completed

- Phase 1 — Project Setup & Core Structure — COMPLETED
  - Vite React project scaffold (files created)
  - Tailwind CSS configuration and base styles
  - Firebase initialization file (`src/firebase/firebase.js`) using environment variables
  - Basic routing for `/login`, `/signup`, and `/dashboard`

- Phase 2 — Authentication System — COMPLETED
  - `Signup` and `Login` pages with basic form validation
  - Firebase Email/Password Authentication integrated
  - `AuthContext` implemented (`src/context/AuthContext.jsx`) to manage user state
  - `ProtectedRoute` component to guard the dashboard

- Phase 3 — Dashboard Layout & Data Entry — COMPLETED
  - Responsive layout with sidebar and header (`src/components/Layout.jsx`)
  - `NewEntryModal` supports three categories: Assignment/Exam, Deadline, Course
  - Data shape saved will be under `users/{uid}/academicData` (see Firestore helpers)

- Phase 4 — Data Persistence (CRUD) — COMPLETED
  - Firestore helpers: `addEntry`, `getAllEntries`, `updateEntry`, `deleteEntry` in `src/firebase/firestore.js`
  - `NewEntryModal` saves entries to Firestore under the signed-in user
  - `AssignmentsList` lists entries and supports deletion

- Phase 5 — Visualization & Progress Tracking — COMPLETED
  - `GradeChart` (Recharts) — shows letter-grade distribution computed from points
  - `ProgressBar` — shows estimated weighted average
  - `UpcomingDeadlines` — lists nearest deadlines/assignments

## Data Schema (Firestore)
Entries are saved under the path `users/{uid}/academicData/{entryId}`. Example documents:

- Assignment/Exam
```
{
  type: 'assignment',
  name: 'Midterm 1',
  course: 'Calculus',
  dueDate: '2025-10-25',
  maxPoints: 100,
  pointsScored: 88,
  weight: 20,
  createdAt: '2025-10-01T...'
}
```

- Deadline
```
{
  type: 'deadline',
  name: 'Project Proposal',
  course: 'CS101',
  date: '2025-11-01',
  deadlineType: 'Project',
  createdAt: '2025-10-01T...'
}
```

- Course
```
{
  type: 'course',
  name: 'Physics 1',
  instructor: 'Dr. Smith',
  targetGrade: '92',
  createdAt: '2025-10-01T...'
}
```

## Next Steps / Improvements
- Add inline editing & update functionality to entries.
- Add search/filtering and course grouping.
- Add per-course grade breakdown and GPA estimation.
- Add tests (unit & integration) and CI configuration.
- Add deployment instructions (Vercel/Netlify/Firebase Hosting) and prepare production env variables.

## Notes & Environment
- This scaffold uses env vars (Vite): VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, etc. Add them to `.env.local`.
- After installing, run `npm run dev`. If Tailwind classes don't show styling, ensure PostCSS/Tailwind are installed by running `npm install`.

---
If you want, I can now:
- install and run dependencies in this environment (if you allow me to run terminal commands),
- implement update/edit UI for entries, or
- add deployment configuration.
