# Student Dashboard — Academic Tracking

This repository contains a full-stack Student Dashboard application built with React (Vite), Tailwind CSS, and Firebase (Google OAuth + Firestore). It implements a multi-phase development plan covering project setup, authentication, data entry, Firestore CRUD, and visualizations.

## Technology Stack
- Frontend: React 18 with Vite
- Styling: Tailwind CSS
- Backend: Firebase Authentication (Google OAuth) and Firestore (serverless)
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
  - `Signup` and `Login` pages with Google OAuth integration
  - Firebase Google Authentication implemented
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

## Authentication
The app uses Firebase Google OAuth for authentication. Users sign in with their Google account and can access the dashboard to track their academic progress.

## Next Steps / Improvements
- Add inline editing & update functionality to entries.
- Add search/filtering and course grouping.
- Add per-course grade breakdown and GPA estimation.
- Add tests (unit & integration) and CI configuration.
- Add deployment instructions (Vercel/Netlify/Firebase Hosting) and prepare production env variables.

## Notes & Environment
- Firebase config is hardcoded in `src/firebase/firebase.js` (can be moved to env vars for security).
- After installing, run `npm run dev`. If Tailwind classes don't show styling, ensure PostCSS/Tailwind are installed by running `npm install`.

---

**HTF25-Team-350** | Student Dashboard for Academic Tracking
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
=======
﻿# HTF25-Team-350

## GitHub submission guide

In this Readme, you will find a guide on how to fork this Repository, add files to it, and make a pull request to contribute your changes.

<details open>
<summary><h3>1. Login to your GitHub Account</h3></summary>
<br>
<p>Go to <a href="https://github.com">github.com</a> to log in.</p>
<ul>
   <li>Open the <a href="https://github.com/cbitosc/HTF25-Team-350">current repo</a> in a new tab.</li>
   <li>Perform all operations in the newly opened tab, and follow the current tab for instructions.</li>
</ul>
</details>

<details open>
<summary><h3>2. Fork the Repository</h3></summary>
<br>
<p align="center">
  <img src="fork.jpeg" alt="Fork the Repository" height="300">
</p>
<ul>
 <li>In the newly opened tab, on the top-right corner, click on <b>Fork</b>.</li>
 <li>Enter the <b>Repository Name</b> as <b>HTF25-Team-350</b>.</li>
 <li>Then click <b>Create Fork</b>, leaving all other fields as default.</li>
 <li>After a few moments, you can view your forked repo.</li>
</ul>
</details>

<details open>
<summary><h3>3. Clone your Repository</h3></summary>
<br>
<ul>
 <li>Click on <b>Code</b> and copy the <b>web URL</b> of your forked repository.</li>
 <li>Open terminal on your local machine.</li>
 <li>Run this command to clone the repo:</li>
<pre><code>git clone https://github.com/your-username/HTF25-Team-350.git</code></pre>
</ul>
</details>

<details open>
<summary><h3>4. Adding files to the Repository</h3></summary>
<br>
<ul>
 <li>While doing it for the first time, create a new branch for your changes:</li>
<pre><code>git checkout -b branch-name</code></pre>
 <li>Add files or modify existing ones.</li>
 <li>Stage your changes:</li>
<pre><code>git add .</code></pre>
 <li>Commit your changes:</li>
<pre><code>git commit -m "Descriptive commit message"</code></pre>
 <li>Push your branch to your fork:</li>
<pre><code>git push origin branch-name</code></pre>
</ul>
</details>

<details open>
<summary><h3>5. Create a Pull Request</h3></summary>
<br>
<ul>
 <li>Click on the <b>Contribute</b> button in your fork and choose <b>Open Pull Request</b>.</li>
 <li>Leave all fields as default, then click <b>Create Pull Request</b>.</li>
 <li>Wait a few moments; your PR is now submitted.</li>
</ul>
</details>

## Thanks for participating!
>>>>>>> e655f645fd0983d85c0b2f2ce8372b3575aed45a
