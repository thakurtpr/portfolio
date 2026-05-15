# Contributing

Thank you for considering a contribution to this project!

## Opening Issues

- Search existing issues before filing a new one.
- Include browser, OS, and Node.js version for bug reports.
- For feature requests, describe the problem you're solving, not just the solution.

## Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feat/<short-description>` | `feat/orbital-rings` |
| Bug fix | `fix/<short-description>` | `fix/camera-jitter` |
| Chore | `chore/<short-description>` | `chore/update-deps` |

## Pull Request Process

1. Fork the repo and create your branch from `main`.
2. Install dependencies: `npm install`
3. Make your changes.
4. Run the test suite: `npm test`
5. Run the linter: `npm run lint`
6. Ensure `npm run build` succeeds.
7. Open a PR against `main` with a clear description of what changed and why.

PRs that break the build or fail tests will not be merged.

## Running Tests

```bash
npm test           # Run full suite once
npm run test:watch # Watch mode
npm run test:coverage # With coverage report
```

## Code Style

- TypeScript strict mode is enabled — no `any` without justification.
- All React components are functional.
- Keep Three.js / R3F logic in `src/components/` and UI logic in `src/components/UI.tsx`.
- Components must not import from each other in a circular pattern.
