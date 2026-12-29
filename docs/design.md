# Design — Khalid Gamal Portfolio

## UI stack (recorded per muse-skills)
PrimeVue (Aura preset, customized) + Tailwind CSS v4. PrimeVue for interactive
components (Button, Card, Tag, Chip, Timeline, Drawer, Avatar, Divider);
Tailwind for layout/spacing only. CSS layer order: theme, base, primevue,
components, utilities. No Vuetify.

## Who / main task
Recruiters and clients evaluating a Flutter developer. One page: identity and
proof (stats, shipped apps with store links) first, then experience, skills,
education, contact.

## Visual direction
Clean adaptive light/dark surface, deep navy text in light mode, Flutter blue
(#0284c7) → teal (#14b8a6) gradient accents used sparingly (hero title,
primary actions, project card headers). Rounded 16–20px cards, subtle shadows,
generous whitespace. No fake app screenshots; project headers are gradient
panels with the app initial.

## Tokens
- Primary palette: sky scale, 600 #0284c7, 700 #0369a1 (light primary for
  4.5:1 white-text contrast), dark primary 300 #7dd3fc on navy.
- Accent: teal #14b8a6 / #0f766e (light text-safe), #5eead4 dark.
- Light: bg #f8fafc, surface #ffffff, text #0f172a, muted #475569, border #e2e8f0.
- Dark: bg #0b1220, surface #111c30, text #e2e8f0, muted #94a3b8, border #1e293b.
- Radius: cards 1rem–1.25rem, pills full. Shadow: sm resting, lg on hover.
- Spacing: 4/8px scale via Tailwind. Section padding py-16/24.

## Fonts / type
Plus Jakarta Sans (Latin) + Cairo (Arabic), system fallback. Moderate
scale (readable, not oversized): hero name 48–60px, hero title 30–40px,
section titles 30–40px, body 16–18px, card text 15px, small 14px.

## Modes
Dark/light via `.dark` class on <html> shared by Tailwind `dark:` variant and
PrimeVue `darkModeSelector: '.dark'`; persisted, respects prefers-color-scheme.
Arabic/English toggle sets `lang`/`dir`; logical properties (ms/me/start/end)
so RTL mirrors. Motion 150–250ms, respects prefers-reduced-motion.
