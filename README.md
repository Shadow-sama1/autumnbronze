# Autumn Bronze Institute

A responsive SvelteKit showcase for an all-girls Catholic high school.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build and preview

```bash
npm run build
npm run preview
```

## Deploy to Vercel

The project uses `@sveltejs/adapter-vercel`. Push to a Git provider, import the repository in Vercel, and keep the framework preset set to SvelteKit.

## Customize

- Editable copy and photo paths: `src/lib/data/mockData.ts`
- Global colors and typography: `src/app.css`
- Page routes: `src/routes/*`
- Replace remote Unsplash photo URLs with school-owned images and update the matching `src` values.

All forms, logins, uploads and PDFs are intentionally mock interactions stored only in browser memory.
