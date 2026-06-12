# Interactive CV Local Design Lab

Static Vite/React prototype for designing the Interactive CV experience.

This is not the final production architecture. It is a local design lab for
page structure, visual direction, static content modelling, redaction handling,
and feature planning.

## What This Is

- React + Vite + TypeScript
- `HashRouter` route preview for static/local browsing
- Local static data modules only
- No backend runtime
- No CMS
- No auth
- No live AI
- No external API calls

## Routes

- `/`
- `/ai`
- `/ai/:model`
- `/projects`
- `/projects/:slug`
- `/stack`
- `/my-brain`
- `/about`
- `/contact`

## Run Locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

Preview a built app:

```bash
npm run preview
```

Browser support note: the design targets current evergreen Chrome, Firefox, and Safari; modern CSS effects are progressive enhancements with solid fallbacks.

## Content Safety

All content in this prototype is static and should be treated as draft or
candidate evidence unless marked otherwise in `frontend/data`. Do not publish
commercial, internal, or redaction-needed material without review.

See `docs/page-data-feature-plan.md` for the page-by-page data and feature plan.
