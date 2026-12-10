# Personal website

Single-page portfolio for Christopher Bagas Laiputra, Data Engineer & Analyst. Designed in Google Stitch (`design/stitch/`), built with Next.js 16, Tailwind CSS 4 and next-themes (dark by default, light toggle).

Project cards show live GitHub stats (language, stars, last push), cached and refreshed at most once an hour.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Configuration

`GITHUB_TOKEN` (optional): copy `.env.example` to `.env.local` and set a fine-grained token with read-only public access to raise the GitHub API rate limit. Without it the site uses unauthenticated requests (60/hour), which is enough because stats are cached.

Content lives in `src/data/profile.ts`.
