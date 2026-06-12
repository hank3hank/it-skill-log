# IT Skill Log

IT Skill Log is a small local-first React app for tracking IT learning, troubleshooting notes, work wins, and resume-ready evidence over time. It helps generate concise, professional resume bullet points from real IT support, security, and systems administration work notes.

## Tech

- React
- TypeScript
- Vite
- Tailwind CSS
- localStorage persistence

## Getting Started

These steps assume you are on Windows and have Node.js/npm installed.

1. Open **PowerShell** or **Command Prompt**.

2. Go to the project folder:

```powershell
cd "C:\Users\HankSchultz\Documents\Codex\2026-06-12\i-want-to-build-a-small"
```

3. Install dependencies. You usually only need to do this once:

```powershell
npm install
```

4. Start the local development server:

```powershell
npm run dev
```

5. Leave that terminal window open. Vite will print a local URL, usually:

```text
http://localhost:5173/
```

6. Open that URL in your browser.

## Stopping the App

In the terminal where `npm run dev` is running, press:

```text
Ctrl + C
```

If PowerShell asks whether you want to terminate the batch job, type `Y` and press Enter.

## Build Check

To make sure the app compiles for production, run:

```powershell
npm run build
```

The compiled production files will be created in the `dist` folder.

## Common Issues

If `npm` is not recognized, install Node.js LTS from `https://nodejs.org`, then close and reopen PowerShell.

If `http://localhost:5173/` says the site cannot be reached, the dev server is not running. Go back to the project folder and run:

```powershell
npm run dev
```

If Vite says port `5173` is already in use, it may give you another URL such as `http://localhost:5174/`. Use the URL Vite prints.

## No-Install Preview

If `npm` is not installed yet, Codex can run a temporary preview server with the bundled local Node runtime. It serves `preview.html` at:

```text
http://localhost:5173
```

This preview uses the same `localStorage` key as the React app, so entries created there will still be available after you install Node.js/npm and run the Vite version.

## Data

Entries are saved in your browser's `localStorage` under the key `it-skill-log.entries.v1`. Use the in-app export buttons to back up your data as JSON or Markdown.

## Notes

This MVP has no login, no external database, and no backend. It includes starter entries so the dashboard, list, detail view, copy button, and exports are useful immediately.
