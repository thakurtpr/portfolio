# Command Center — 3D Interactive Portfolio

An interactive developer portfolio built with Next.js and Three.js. Explore a 3D scene where a central icosahedron core represents the developer's bio, and four holographic terminals showcase key skill areas.

## Tech Stack

| Layer | Library | Version |
|-------|---------|---------|
| Framework | Next.js | 16.2.2 |
| UI | React | 19.2.4 |
| 3D Engine | Three.js | 0.183.2 |
| R3F Bindings | @react-three/fiber | 9.5.0 |
| R3F Helpers | @react-three/drei | 10.7.7 |
| Animation | Framer Motion | 12.38.0 |
| Styling | Tailwind CSS | 4 |
| Language | TypeScript | 5 |

## Prerequisites

- **Node.js** 20 or higher — [nodejs.org](https://nodejs.org/)
- **npm** 10+ (bundled with Node 20)

## Getting Started

```bash
# 1. Clone
git clone https://github.com/YOUR_GITHUB_USERNAME/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local
# Edit .env.local with your name, links, and email

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The 3D scene loads in-browser.

## Running Tests

```bash
npm test               # Run once
npm run test:watch     # Watch mode
npm run test:coverage  # With coverage report
```

## Build for Production

```bash
npm run build    # Next.js production build
npm start        # Serve the production build
```

## Using Make

A `Makefile` wraps the common commands:

```bash
make install   # npm install
make dev       # npm run dev
make test      # npm test
make build     # npm run build
make lint      # npm run lint
make clean     # Remove .next and coverage artifacts
```

## Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_OWNER_NAME` | No | Your name in bio + page title | `"Jane Doe"` |
| `NEXT_PUBLIC_TAGLINE` | No | Professional tagline in bio | `"Systems Architect"` |
| `NEXT_PUBLIC_GITHUB_URL` | No | "View Projects" button target | `"https://github.com/janedoe"` |
| `NEXT_PUBLIC_EMAIL` | No | "Contact Me" mailto target | `"jane@example.com"` |

All variables are optional — the app renders with sensible placeholder defaults if none are set.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      — Root layout, Geist fonts, metadata
│   ├── page.tsx        — Entry point; manages showBio / activeTerminal state
│   └── globals.css     — Tailwind base + color scheme
└── components/
    ├── Scene.tsx        — <Canvas> wrapper, lights, stars, contact shadows
    ├── Core.tsx         — Animated icosahedron; click opens bio modal
    ├── Terminal.tsx     — Holographic skill panel; click reveals details
    ├── CameraController.tsx — Smooth camera lerp using OrbitControls target
    └── UI.tsx           — 2D HUD overlay and bio modal
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
