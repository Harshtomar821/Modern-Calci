# Interactive Wall Calendar

A responsive Next.js wall calendar built for a frontend engineering challenge. The app focuses on a clean physical-calendar look, date range selection, integrated notes, and a simple light/dark theme toggle.

## What it does

- Wall-calendar inspired layout with a dedicated hero panel
- Range selection on the calendar grid
- Integrated notes section with:
  - Range note for the selected dates
  - Monthly memo for general planning
- Submit action that saves the current plan into the page view
- Light and dark mode toggle
- Fully responsive layout for desktop and mobile

## Frontend-only scope

This project is intentionally frontend-only.

- No backend
- No API
- No database
- No server persistence

All interaction is handled in React state inside the page.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- shadcn/ui components
- Tailwind CSS
- react-day-picker
- date-fns

## Run Locally

Install dependencies and start the dev server:

```bash
pnpm install
pnpm dev
```

Open:

```bash
http://localhost:3000
```

## Key Files

- [app/page.tsx](app/page.tsx) - main interactive calendar experience
- [app/layout.tsx](app/layout.tsx) - root layout and theme setup
- [app/globals.css](app/globals.css) - global theme tokens and base styles

## Notes

The submit button stores the current plan in the page state and displays it in the "Current Plan" section below the main layout.
