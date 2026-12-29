# Khalid Gamal — Portfolio

Portfolio website for Khalid Gamal, Flutter Developer. Built with
[Nuxt 4](https://nuxt.com), [PrimeVue](https://primevue.org) (Aura preset)
and [Tailwind CSS v4](https://tailwindcss.com). Dark/light mode and
Arabic/English (RTL/LTR) toggles, both persisted in `localStorage`.
All content lives in `app/data/portfolio.ts` (typed, bilingual).

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # production build into .output/
npm run preview    # preview the production build
```

## Verify

```bash
bash scripts/verify.sh   # typecheck + production build, must exit 0
```

## Structure

- `app/pages/index.vue` — single page composing the sections
- `app/components/` — small single-purpose components (header, hero,
  project card, timeline, skills, education, contact, footer, toggles)
- `app/composables/` — `useTheme`, `useLocale`
- `app/data/portfolio.ts` — all CV content, English + Arabic
- `app/theme.ts` — PrimeVue preset (Flutter blue → teal)
- `docs/design.md`, `docs/plan.md` — design tokens and plan
