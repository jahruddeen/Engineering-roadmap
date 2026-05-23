# Engineering Roadmap

Starter app for tracking engineering initiatives: tech debt, infrastructure, security, reliability, and DX work.

## Features

- **Kanban** — drag cards between Backlog → Planned → In progress → In review → Done
- **List** — sortable table with priority and ownership
- **Timeline** — group by quarter (2026 Q1–Q4)
- **Filters** — search, status, category, priority, quarter
- **Persistence** — auto-saves to `localStorage`
- **Export** — JSON and Markdown downloads; JSON import
- **Theme** — dark / light toggle

## Run locally

```bash
cd roadmap-app
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Customize

- Edit sample data in `src/data/seed.ts`
- Adjust categories, statuses, or quarters in `src/types.ts` and `src/lib/labels.ts`
