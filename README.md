# AI Resume

A React + Vite resume builder with live template preview, AI-assisted bullet improvement, resume parsing (PDF, DOCX, TXT), ATS scoring, and PDF/DOCX export.

## Features

- **Live Two-Column Editor**: Edit personal info, summary, experience, projects, education, and skills with instant preview (stacked on mobile).
- **Templates**: Switch live between **Modern**, **Classic**, and **Minimal** templates.
- **AI Assistance**:
  - Improve summary, experience, and project descriptions with strong action verbs and ATS-friendly phrasing.
  - Optional **Tailor to job description** input for keyword alignment and ATS score analysis.
  - Magic Import from PDF, DOCX, or TXT files.
  - Automatic backend fallback across configured AI providers (`Groq` → `Gemini` → `Perplexity`).
- **Export**: Print-ready PDF (`Download PDF` via browser print) and Word (`Export DOCX`).

## Environment Variables

Create a `.env` file in the project root (see `.env.example`):

- `PORT` — Express API server port (default `3001`, matched by the Vite `/api` proxy in `vite.config.js`).
- `GROQ_API_KEY` — Server-side Groq API key.
- `GEMINI_API_KEY` — Server-side Google Gemini API key (used as fallback).
- `PERPLEXITY_API_KEY` — Server-side Perplexity API key (used as fallback).

At least one AI provider key must be set for AI features to work. Never commit `.env`.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start both the Express API server and the Vite dev server:
   ```bash
   npm run dev:full
   ```
3. Open `http://localhost:5173` in your browser.

### Other Scripts

- `npm run dev` — Start Vite frontend only.
- `npm run server` — Start Express API backend only.
- `npm run build` — Build production bundle to `dist/`.
- `npm run lint` — Run ESLint.
