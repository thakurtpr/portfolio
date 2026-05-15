# 3D Portfolio — Build Checklist

Track every task needed to ship. Check off as done.

---

## Phase 1 — Bug Fixes (do first)

- [x] **Fix camera conflict** — `CameraController.tsx`: replace `state.camera.lookAt()` with lerping `OrbitControls` target ref. Pass `controls` ref down from `Scene.tsx` using `useControls()` from drei, or disable `OrbitControls` rotation while a terminal is active.
- [x] **Remove OrbitControls during terminal focus** — when `activeTerminal` is set, disable OrbitControls so CameraController fully takes over; re-enable on deselect.

---

## Phase 2 — Content (personalization)

- [x] **Update `layout.tsx` metadata** — set real `title`, `description`, and `og:image` for SEO.
- [x] **Real bio in `UI.tsx`** — replace placeholder "Systems Architect" copy with actual name, tagline, and bio paragraph.
- [x] **Update skill `details` strings in `Scene.tsx`** — replace generic descriptions with specific project examples, tech stacks, and achievements per skill terminal.
- [x] **Add social links** — GitHub, LinkedIn, email in the bio modal footer (UI.tsx).
- [x] **Replace HUD name** — change "Command Center" in UI.tsx top-left to your own branding/name.

---

## Phase 3 — New Features

- [x] **Projects page/section**
  - Wire up "View Projects" button in `UI.tsx`
  - Create `src/components/Projects.tsx` — a slide-in panel or new route listing 3–5 featured projects with title, stack, GitHub link, live link
  - Projects data: define as a typed array (same pattern as SKILLS)

- [x] **Contact section**
  - Wire up "Contact Me" button in `UI.tsx`
  - Create `src/components/Contact.tsx` — simple modal with GitHub / LinkedIn / email links OR a form (react-hook-form + a serverless function or mailto: fallback)

- [x] **Loading / Suspense fallback**
  - Replace `fallback={null}` in `Scene.tsx` Suspense with a styled loading screen
  - Create `src/components/Loader.tsx` — progress bar or animated text e.g. `SYSTEM BOOT...`

- [x] **Orbital rings around Core** (polish)
  - Add 2–3 torus rings at different axis angles around the icosahedron in `Core.tsx`
  - Animate them rotating at different speeds in `useFrame`

- [x] **Connection lines between Core and Terminals**
  - In `Scene.tsx` use `<Line>` from drei to draw dashed lines from `[0,0,0]` to each terminal position
  - Highlight the active terminal's line in cyan

- [x] **Typewriter effect for terminal details**
  - In `Terminal.tsx`, when `isActive` flips to true, animate the `details` string character-by-character using a simple `useState` + `useEffect` interval

- [ ] **Ambient particle field / nebula** (polish)
  - Add a custom particle system behind the stars for a more dynamic background

---

## Phase 4 — Responsive / Accessibility

- [x] **Mobile layout**
  - On small screens (< 768px): disable 3D canvas or simplify (reduce star count, disable shadows)
  - Make bio modal full-width on mobile
  - Add touch hints ("tap core", "tap panels") to HUD text on mobile

- [x] **Keyboard navigation**
  - Allow pressing `1`–`4` to activate terminals
  - Allow `Escape` to deselect / close modal
  - Add focus ring styles for button accessibility

- [x] **Reduced-motion support**
  - Respect `prefers-reduced-motion`: skip Float animations and camera lerp when set

---

## Phase 5 — Performance

- [x] **Reduce draw calls** — merge static geometries if adding more objects
- [x] **Suspense + dynamic import** — `dynamic(() => import('@/components/Scene'), { ssr: false })` in `page.tsx` to avoid SSR issues with Three.js
- [ ] **Lighthouse audit** — run after all features are in; target 90+ performance
- [ ] **Bundle analysis** — `next build` and check chunk sizes; lazy-load framer-motion if too heavy

---

## Phase 6 — Deployment

- [ ] **Update `package.json` name** from `"portfolio"` to something unique
- [ ] **Environment variables** — add `.env.local` for any contact form API keys
- [ ] **Vercel deployment**
  - Connect repo to Vercel
  - Set `Root Directory` to `portfolio` in Vercel project settings
  - Confirm build passes: `npm run build`
- [ ] **Custom domain** — configure DNS if you have one
- [ ] **OG image** — add a static or generated `og:image` for social sharing previews

---

## Done

_(move items here as they're completed)_

- [x] Initial Next.js project scaffolding
- [x] Three.js scene setup (Canvas, lights, stars, shadows)
- [x] Core icosahedron with hover + click states
- [x] 4 skill terminal panels with holographic material
- [x] Smooth camera lerp via CameraController
- [x] Bio modal with Framer Motion animation
- [x] 2D HUD overlay
- [x] Fix OrbitControls + CameraController conflict (Phase 1)
- [x] Phase 2 content updates (metadata, bio, social links, HUD name)
- [x] Phase 3 features (Projects, Contact, Loader, Orbital rings, Connection lines, Typewriter)
- [x] Phase 4 accessibility (mobile layout, keyboard nav, reduced-motion)
