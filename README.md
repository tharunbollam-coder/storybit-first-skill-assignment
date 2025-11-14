## StoryBit Streaming Dashboard

A simplified Netflix/Hulu-style dashboard built with Next.js 16 (App Router), TypeScript, and Tailwind CSS. The app fetches data from TMDB, displays a hero banner, multiple horizontal rows, and a movie detail page optimized for Vercel deployments.

### ✨ Features
- Server-rendered homepage with three curated categories (Popular, Now Playing, Top Rated)
- Hero banner with high-resolution imagery, LCP-friendly loading, and quick actions
- Reusable `MovieRow` client component with smooth horizontal scrolling for posters
- Dynamic movie detail route with metadata, genres, runtime, and external link
- Responsive, accessible UI with dark theme styling and Next Image optimizations

### 🧰 Tech Stack
- Next.js 16 App Router + React 19
- TypeScript with strict settings
- Tailwind CSS 3.4
- TMDB v3 REST API
- Vercel (deployment target)

---

## Getting Started

```bash
npm install
cp env.example .env.local  # fill in your TMDB key
npm run dev
```

Visit `http://localhost:3000` to view the dashboard.

### Environment Variables
Create `.env.local` (ignored by git) based on `env.example`:

```
TMDB_API_KEY=your_tmdb_api_key_here
```

You can obtain a key for free by creating a TMDB developer account.

---

## Available Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start the development server                 |
| `npm run build` | Create an optimized production build         |
| `npm run start` | Run the production build                     |
| `npm run lint`  | Run ESLint with Next.js core-web-vitals set  |

---

## Project Structure

```
app/            # App Router routes (homepage + dynamic movie pages)
components/     # Reusable UI components (Header, Hero, MovieRow, etc.)
lib/            # Server-only TMDB fetch helpers
types/          # Shared TypeScript interfaces
public/         # Static assets
env.example     # Environment variable contract
AI_Report.md    # Required AI usage summary
```

---

## Deployment Checklist

- [ ] Push the repo to GitHub with clear commits
- [ ] Set `TMDB_API_KEY` in Vercel → Project Settings → Environment Variables
- [ ] Deploy via Vercel (import GitHub repo or `vercel deploy`)
- [ ] Verify remote build succeeds (`npm run build`)
- [ ] Update `AI_Report.md` with final GitHub + Vercel URLs

Refer to `AI_Report.md` for details on AI-assisted steps in this project.
