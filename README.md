# 🧠 DSA & System Design Trainer

A local-first web app to build your data-structures/algorithms and system-design
skills. Practice problems by pattern, review with spaced repetition, run AI mock
interviews, and sketch architectures on a canvas.

All your progress is stored **locally in your browser** — no account, no database.
The only piece that needs a server is the AI mock interview (to keep your API key
off the client).

## Features

| Tab | What it does |
|-----|--------------|
| **Dashboard** | Progress at a glance — **cold-solve count** (the metric that matters), solved total, reviews due, a **daily streak tracker** (current + longest streak, active-day count, and a last-14-days activity strip — any solve/review counts as an active day), per-pattern bars, and a **per-company breakdown** across all 12 companies |
| **Diagnostic** | A one-page audit of **~30 canonical problems (2 per pattern)**: cold-solve each and mark Cold/Hint/Read, and a live **map** shows each pattern as Solid / Shaky / Needs work / Not tested — so you study your real gaps instead of re-doing the whole set |
| **Study Plan** | A **14-week route** (~2 hrs/day) with a daily time-blocked routine, a phase-grouped calendar that tracks against your real solved-count (on-track / behind-pace indicator + target finish date), and a live **"this week's focus"** card. **Carry-forward** queues the earliest unsolved problems across every week up to now — so skipped work rolls into your queue (tagged with its week) instead of falling off — and a **time-per-day input** (1–4 hrs) auto-suggests the right number of weeks — which pushes the finish date and advances the curriculum more slowly rather than marking you "behind." A manual timeline stepper can override the suggestion |
| **Learn** | Classroom-style lessons (24), split into **DSA Patterns** (every core pattern + high-frequency techniques: prefix sums, tries, union-find, topological sort, advanced graphs, greedy, bit manipulation) and **ML / AI Theory** (ML fundamentals, LLMs & transformers, RAG). Each has the core idea, recognition cues / key points, a **skeleton or formula to memorize**, common pitfalls, and the problems (or concept cards) to practice. One-click **"Drill this skeleton in Review"** per lesson, or **"Drill all skeletons"** to bulk-seed the whole set into your SRS deck |
| **Practice** | The full **NeetCode 150** roadmap grouped by pattern (18 patterns, 157 problems); track status, confidence & notes; reveal a one-line hint; push a problem into your review deck. A **pseudocode-first scaffold** ("① Plan it first") makes you derive the approach in plain words — brute force → bottleneck → pattern → steps → edge cases — *before* touching code, with a one-click template. Then a **"How did you solve it?"** ladder (Solved cold / Brute force / Needed a hint / Read solution) enforces honest practice — only cold solves count, but "Brute force" captures the real milestone of coding a working solution from scratch before you can optimize. The Dashboard shows the full breakdown. Each problem is tagged with the **companies** it's commonly associated with — 8 big-tech (Google, Amazon, Meta, Microsoft, Uber, Netflix, LinkedIn, ByteDance/TikTok) plus 4 AI labs (OpenAI, Anthropic, NVIDIA, Databricks), all of which hire heavily for AI/ML — filter by company to focus |
| **Review** | SM-2 spaced repetition over concept cards — DSA (complexities, data structures), **ML Fundamentals, LLMs & GenAI, RAG & Retrieval**, system-design fundamentals, and **Code Templates** (write BFS/DFS/binary-search/DSU/Dijkstra from memory to build implementation fluency) — plus any problems you flag |
| **Mock Interview** | Chat with an AI interviewer across **4 tracks** — DSA coding, system design, **ML / AI concepts (ML, LLMs, RAG)**, and **ML system design** — that probes your reasoning and gives feedback |
| **Cheat Sheets** | Last-minute revision to skim before an interview — a **DSA** sheet (input-size → target complexity, keyword → pattern map, data-structure/algorithm complexity tables, must-know templates, gotchas, interview flow) and an **ML/AI** sheet (core ML formulas, LLMs/transformers, RAG, ML-system-design phases, quick-fire answers, don't-say traps) |
| **System Design** | Drag-and-drop architecture canvas (React Flow) with system + **ML/AI components** (LLM, Vector DB, Embedding Model, Feature Store, Model Server…), classic design challenges **plus ML challenges** (recommendation system, RAG search, training pipeline, real-time serving), and per-challenge checklists |

## Stack

- **Frontend:** Vite + React + TypeScript + Tailwind CSS v4, Zustand (localStorage persistence), React Flow (`@xyflow/react`)
- **Backend (optional, AI only):** FastAPI proxy to the Anthropic API

## Getting started

### 1. Frontend (everything except AI interviews)

```bash
npm install
npm run dev
```

Open http://localhost:5173. That's it — Practice, Review, Dashboard, and System
Design all work with no backend.

### 2. Backend (only for Mock Interview)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export GEMINI_API_KEY=...              # your key (or use ANTHROPIC_API_KEY)
uvicorn main:app --reload --port 8000
```

The backend **auto-detects the provider** by whichever key is set (Gemini
preferred if both):

- **Gemini** — set `GEMINI_API_KEY`. Free key from https://aistudio.google.com/apikey
- **Anthropic** — set `ANTHROPIC_API_KEY`. Key from https://console.anthropic.com/

The Vite dev server proxies `/api/*` to `http://localhost:8000`, so once the
backend is running the Mock Interview tab lights up.

Override the model if you like (defaults: `gemini-2.5-flash` / `claude-sonnet-5`):

```bash
export INTERVIEW_MODEL=gemini-2.5-flash
```

## Project layout

```
my_app/
├── src/
│   ├── data/          # problem bank, concept cards, design challenges
│   ├── lib/srs.ts     # SM-2 spaced-repetition algorithm
│   ├── store/         # Zustand store (localStorage-persisted)
│   ├── components/    # shared UI + the React Flow node
│   └── pages/         # Dashboard, Practice, Review, MockInterview, SystemDesign
└── backend/
    └── main.py        # FastAPI /api/interview endpoint
```

## Build

```bash
npm run build      # type-checks then builds to dist/
```

## Extending it

- **Add problems:** edit `src/data/problems.ts` (append to `RAW_PROBLEMS`; patterns are derived automatically).
- **Company tags:** edit `src/data/companyTags.ts` — the `COMPANY_TAGS` map (problem id → companies) and the `COMPANIES` list (add a company + its color). Tags are merged onto problems automatically.
- **Add concept cards:** edit `src/data/concepts.ts`.
- **Add design challenges / components:** `src/data/designChallenges.ts` and the `PALETTE` in `src/pages/SystemDesign.tsx`.

## Notes

- Progress lives in `localStorage` under the key `dsa-trainer-v1` — per-browser,
  per-device. To move it or back it up, use **Export / Import** on the Dashboard
  ("Backup & move devices"): Export downloads a JSON file; Import restores it on
  another machine. (For automatic cross-device sync you'd add a backend + accounts.)
- The interview endpoint is non-streaming for simplicity; swapping in SSE
  streaming is a nice future upgrade.
```
