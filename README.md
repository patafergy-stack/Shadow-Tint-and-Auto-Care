# Shadow Tint and Auto Care
Run locally: `npm install` then `npm run dev` (http://localhost:5173).
Edit packages: `src/content/packages.json`. Business info, social links, gallery: `src/content/site.json`. Colors: `src/theme.ts`.
Gallery photos: put files in `public/gallery/` and set `src` (e.g. `/gallery/job1.jpg`).
Secrets: never commit `.env`. Copy `.env.example` to `.env`.
Workflow: work on `dev` branch, review locally, owner approves, log in CHANGELOG.md, then merge to `main` and run the Deploy workflow manually.
