# Portfolio Project — Session Checkpoint

> Load this file at the start of every session. It replaces the need to crawl the codebase.

---

## Project at a Glance

**Type:** 3D interactive developer portfolio  
**Stack:** Next.js 16 · React 19 · Three.js · @react-three/fiber · @react-three/drei · Framer Motion · Tailwind CSS v4 · TypeScript  
**Root dir:** `/Users/thakur/thakur-dev/thakur-personal/portfolio/`  
**Branch:** `feat/3d-portfolio-initial-setup-1407653725658912430` → merge target `main`  
**Dev command:** `cd portfolio && npm run dev` (port 3000)

---

## File Map (all relevant files)

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          — root layout, font config, metadata (still placeholder)
│   │   ├── page.tsx            — entry point, holds showBio + activeTerminal state
│   │   └── globals.css         — global Tailwind base styles
│   └── components/
│       ├── Scene.tsx           — <Canvas> with lights, stars, Core, Terminals, CameraController
│       ├── Core.tsx            — central icosahedron; click → opens bio modal
│       ├── Terminal.tsx        — holographic skill panel; click → zoom + details overlay
│       ├── CameraController.tsx — smooth lerp camera to active terminal or default view
│       └── UI.tsx              — 2D HUD overlay, bio modal (framer-motion), action buttons
├── package.json                — deps listed below
└── CHECKPOINT.md               — this file
```

---

## Architecture / Data Flow

```
page.tsx
  ├── state: showBio (bool)  →  passed to UI.tsx
  └── state: activeTerminal (string|null)  →  passed to Scene.tsx + UI.tsx

Scene.tsx
  ├── SKILLS array (4 entries) — defines id, title, description, details, position
  ├── Core       → onClick fires onCoreClick → sets showBio=true
  ├── Terminal[] → onClick fires onTerminalClick(id) → sets activeTerminal
  └── CameraController — reads activeTerminal, lerps camera to terminal or resets

UI.tsx
  ├── AnimatePresence bio modal — shown when showBio=true
  │     ├── "View Projects" button  (NO-OP — not wired up yet)
  │     └── "Contact Me" button    (NO-OP — not wired up yet)
  └── Static HUD text (top-left + bottom-right)
```

---

## Skills / Terminals (hardcoded in Scene.tsx)

| id | title | description | position |
|----|-------|-------------|----------|
| systems | Systems Engineering | Golang & Rust | [4, 0, 0] |
| devops | DevOps & Infra | Kubernetes | [-4, 0, 0] |
| observability | Observability | Prometheus | [0, 0, 4] |
| frontend | Frontend & UI | React & 3D | [0, 0, -4] |

---

## Known Bugs / Issues

1. **Camera conflict** — `CameraController` calls `camera.lookAt()` every frame while `OrbitControls` also controls camera rotation. They fight each other. Fix: lerp `OrbitControls.target` instead of calling `camera.lookAt()` directly.
2. **Metadata not updated** — `layout.tsx` still has `"Create Next App"` title/description.
3. **No real content** — bio, skills details, and project links are all placeholder text.
4. **Dead buttons** — "View Projects" and "Contact Me" in UI.tsx have no `onClick` handlers.

---

## Checklist (see CHECKLIST.md for full detail)

Quick status at a glance — update this as work progresses:

- [ ] Fix CameraController + OrbitControls conflict
- [ ] Update metadata in layout.tsx
- [ ] Fill in real bio + personal info in UI.tsx
- [ ] Wire up "View Projects" button
- [ ] Wire up "Contact Me" button
- [ ] Projects section/page
- [ ] Mobile responsiveness
- [ ] Loading/Suspense fallback screen
- [ ] Deployment (Vercel)
