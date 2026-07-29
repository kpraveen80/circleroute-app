# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

CircleRoute is a mobile-first, single-page React demo app: "a private, trust-first way for neighbors to share routes and help each other out." It's a UI prototype — there is no backend, no routing library, no persistence. All state lives in memory in `App.jsx` and resets on reload. Login accepts any non-empty name (no real auth) and immediately kicks off an auto-playing scripted demo.

## Commands

```bash
npm run dev       # start Vite dev server with HMR
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

There is no test suite configured in this repo.

## Architecture

**Single source of truth**: `App.jsx` owns essentially all app state (auth, active tab, search query, routes/needs lists, the bottom sheet form, toast, and the demo player) via `useState`/`useRef`, and passes state + callbacks down as props. Screens and components are otherwise stateless/presentational (the only exception is `LoginPage`, which owns its own text-input state).

**Navigation is not routing** — there's no router. `App.jsx` holds a `tab` string state and an if/else chain picks which screen component to render (`RoutesScreen`, `NeedsScreen`, `DiscoverScreen`, `MessagesScreen`, `ProfileScreen`). `TabBar` just calls `onSelect(tabKey)`.

**The "sheet"** (`Sheet.jsx`) is a single generic bottom-sheet modal reused for both "Add Route" and "New Need" forms, keyed off a `sheet` state value of `"route" | "need" | null` with two shared generic fields (`field1`, `field2`). If you add a third sheet type, follow this same pattern rather than creating a new modal component.

**The scripted demo** (`src/data/demoSteps.js` + the `playDemo`/`stopDemo`/`demoTimer` logic in `App.jsx`) is the app's centerpiece, not an incidental feature. `buildDemoSteps(actions)` returns an ordered array of `{ caption, run }` steps; `App.jsx` advances through them on a `setInterval` (`DEMO_STEP_MS` = 3200ms), driving the real app state (tab, query, sheet fields) so the UI visibly walks through a "Meera needs a delivery, Arjun helps" story. It auto-starts ~500ms after login. Because the interval callback closes over stale state, current sheet/field/route/need values are read through a `latest` ref (see the comment in `App.jsx`) rather than from the closed-over state — preserve this pattern if you touch demo logic to avoid reintroducing stale-closure bugs.

**Static content lives in `src/data/`**: `initialData.js` holds seed arrays/objects (`initialRoutes`, `initialNeeds`, `categoryDefs`, `destinations`, `matches`, `profile`, `stats`, `reviews`, `tabDefs`) rendered by the screens — treat this as demo fixture data, not a real data layer. `demoSteps.js` holds the walkthrough script described above.

**Styling**: plain CSS, no CSS-in-JS or Tailwind. `index.css` defines the design tokens (colors, safe-area insets) as `:root` custom properties (`--navy`, `--blue`, `--green`, `--border`, etc.) plus global element resets. `App.css` has all component/screen styles, organized in commented sections (`/* ---------- Section ---------- */`) by component name — add new component styles as a new section rather than scattering rules. Class names follow a loose BEM-ish convention (`.route-card`, `.route-card__title`, `.route-card__tag`). `.tap` / `.tap-sm` are shared utility classes for a small press-scale interaction on buttons.

**File layout**:
- `src/components/` — reusable chrome: `LoginPage`, `TabBar`, `Sheet`, `Toast`, `DemoBar`
- `src/screens/` — one component per tab: `RoutesScreen`, `NeedsScreen`, `DiscoverScreen`, `MessagesScreen`, `ProfileScreen`
- `src/data/` — static fixtures and the demo script, no components

## Conventions

- Functional components with hooks only; no class components.
- Props destructured in the function signature; no `PropTypes` or TypeScript (this is a plain `.jsx` project despite `@types/react` being present for editor support).
- Event handlers and derived callbacks in `App.jsx` are wrapped in `useCallback`; keep that pattern when adding new handlers passed down as props.
- oxlint enforces `react/rules-of-hooks` (error) and `react/only-export-components` (warn); run `npm run lint` before considering a change done.
