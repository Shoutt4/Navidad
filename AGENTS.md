# AGENTS.md

Single-package Vite 8 + React 19 + TypeScript 6 + Tailwind CSS v4 SPA (`navidad`), with Three.js via `@react-three/fiber` + `@react-three/drei` for a 3D Christmas tree and gift box, plus YouTube IFrame API background music. No backend, tests, or CI workflows. `README.md` is stock Vite boilerplate; trust `package.json` and configs.

## Commands

Use npm (`package-lock.json`). Verified passing:

- `npm run dev` — Vite dev server (with `@vitejs/devtools`, serve-only)
- `npm run lint` — `eslint .` (flat config, TS files only)
- `npm run build` — `tsc -b && vite build` (only typecheck path; there is no `typecheck` script)
- `npx tsc -b` — typecheck without bundling
- `npm run preview` — serve built `dist/`

No test runner is configured; do not assume `npm test`.

## Entrypoints & structure

- Entry UI is `src/App.tsx`: it owns the page gradient, header, full-screen responsive scene (padded on mobile so the star clears the header), floating hint, and modal state (`none` / `password` / `album`). Clicking the 3D gift box opens the transparent password modal; unlocking opens the box, then the album modal opens after 2.2 s so the letter and full-screen confetti can be seen. No router or state library.
- `ChristmasTreeCanvas` renders the shared R3F scene and accepts `children` for extra 3D objects inside the same Canvas (`App` passes `<GiftBox />` there). Its wrapper is transparent; the page background gradient lives on `<main>` in `App.tsx`.
- Global theme tokens live in `src/index.css`: Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config.js` or PostCSS config; configure in CSS with `@theme`). Styling is Tailwind utility classes only; the old template `App.css`/demo assets were removed. No CSS-in-JS.
- Christmas palette is defined in two matching places: Tailwind `@theme` tokens in `src/index.css` (`bg-pino-profundo`, `text-champan`, `border-oro-viejo`, etc.) and `PALETTE` in `src/theme/palette.ts` (hex strings for Three.js colors). Keep both in sync: lino `#E4E3D3`, rosa ponche `#ED8997`, rojo fiesta `#D62B33`, pino profundo `#154734`, oro viejo `#BD8B13`, champán `#F2DFA7`.
- Feature-based layout: `src/features/christmas-tree/`, `src/features/gift-box/`, and `src/features/music/`, each with `components/`, `hooks/`, `constants/`, `types/` (and `utils/` where needed), and an `index.ts` barrel. Add new features as sibling folders under `src/features/`.
- Tree geometry is procedural (no model assets): layout/tuning lives in `constants/tree-config.ts`; ornaments use a seeded PRNG so the layout is stable across reloads. Rotation respects `prefers-reduced-motion`; responsive fit is computed in `useResponsiveTreeScale` from the R3F viewport, not CSS media queries.
- Gift box is procedural too: hollow body + animated floating lid, bow, inner light, a letter mesh using a runtime `CanvasTexture` (`utils/create-letter-texture.ts`) with text from `GIFT_MESSAGE`, and a 3D instanced confetti burst (`components/Confetti.tsx`, rendered at scene level in `App`, not inside the box group: strips + stars launched from the box, bottom corners, and a full-screen rain to cover the viewport). Clicking the box calls `onBoxClick` (pointer cursor managed on `document.body`). The passcode is `2023` in `constants/gift-box-config.ts`; entry state lives in `useGiftBoxCode` (`submit()` returns whether the code was correct). The keypad (`PasscodeKeypad`) is HTML/Tailwind inside the transparent `PasswordModal`, supports physical keyboard input, and only mounts while the modal is open. On unlock, `AlbumModal` is a palette-only scrapbook spread (pino-profundo night panel with polaroid + torn lino paper with handwriting) showing the four photos from `ALBUM_PHOTOS` (sources `/imagen1.jpeg` … `/imagen4.jpeg`) with per-photo dedications and arrow/dot/keyboard navigation. Its handwriting fonts (`font-hand` Caveat, `font-note` Kalam) load from Google Fonts in `index.html` with `Segoe Print`/cursive fallbacks; torn edges use Tailwind arbitrary `clip-path` polygons. `useGiftBoxPlacement` duplicates the tree's framing constants (`sceneFrame`) to keep box and tree scaled/positioned consistently — update both if tree framing changes.
- Background music (`src/features/music/`): `useYouTubeMusic` creates the YouTube embed iframe immediately with `autoplay` (video `RBumgq5yVrA`, "Let Her Go" — Passenger, looped) and then attaches the IFrame API via the pre-existing iframe to set volume and controls. If the browser blocks unmuted autoplay, status becomes `blocked` and the first pointer/touch/click/key gesture anywhere resumes playback. `MusicPlayer` is the fixed top-right pill button (play/pause/activate).
- Data models live in feature-local `types/` folders; shared palette types live in `src/theme/palette.ts`.
- Static assets: `public/` is served at `/` (`favicon.svg`, `icons.svg`, and the album photos `imagen1.jpeg`–`imagen4.jpeg`; image filenames are referenced from `ALBUM_PHOTOS`). The 3D tree uses no external model assets.
- `.github/modernize/` is a self-contained automation tool runtime, not app code or CI; leave it alone when working on the UI.

## Non-obvious constraints

- **React Compiler is enabled** via `@rolldown/plugin-babel` + `reactCompilerPreset()` in `vite.config.ts`. Do not add manual `useMemo`/`useCallback`/`React.memo`; keep components obeying Rules of React (`eslint-plugin-react-hooks` v7 flat recommended) and only export components/hooks from component files (`eslint-plugin-react-refresh` vite preset).
- **TypeScript is strict in ways `strict` alone doesn't show** (`tsconfig.app.json`): `verbatimModuleSyntax` (use `import type` for types), `erasableSyntaxOnly` (no `enum`, `namespace`, or constructor parameter properties), `noUnusedLocals` + `noUnusedParameters` (unused symbols fail `npm run build`).
- **All data must be explicitly typed**: both tsconfigs enable `strict`, and ESLint errors on `any` (`no-explicit-any`) and `unknown` (`@typescript-eslint/no-restricted-types`). Reach for concrete interfaces/union types in `src/types/` instead of casts or `unknown`.
- TS project references: `tsconfig.app.json` covers `src/`; `tsconfig.node.json` covers only `vite.config.ts`. Both write `.tsbuildinfo` under `node_modules/.tmp/`.
- Dependencies are current-generation majors: Vite 8 (Rolldown), ESLint 10 flat config, TypeScript ~6.0, React 19.3. Do not introduce legacy config formats (e.g. `.eslintrc`, Babel config files). `@react-three/fiber` 9 peers require `react >=19 <19.4`; don't bump React to 19.4+ without checking compatibility.
