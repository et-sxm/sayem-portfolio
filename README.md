# Sayem Ansari — Portfolio

A personal portfolio exploring AI, data, software and creative technology through carefully built digital experiences.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber · GSAP · Lenis · Playwright

## Experience

- Editorial, responsive portfolio with a site-wide light/dark theme.
- Custom Blender-made 3D signature sculpture, exported as GLB and animated in the browser.
- Interactive project capsule carousel and capability dock.
- Cursor-focused portrait reveal.
- Motion and interaction details designed with reduced-motion and touch-device behaviour in mind.

## Featured work

The portfolio presents three projects at different stages of development:

- **AI Cloud Infrastructure** — experiments with running local AI models and API workflows on free compute.
- **Browser Extension** — an in-progress software project.
- **AI Video Studio** — an early exploration of AI-assisted creative workflows.

Project descriptions are intentionally scoped to the work completed; no unverified performance claims or metrics are presented.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

## Structure

- `src/app` — application route, metadata and global styling.
- `src/components` — interactive portfolio components.
- `public/models` — optimized GLB sculpture and its studio preview.
- `public/images` — optimized portrait asset.
- `scripts` — reproducible Blender sculpture-generation script.
- `tests` — Playwright browser and interaction tests.

## Notes

- The 3D scene has a non-WebGL fallback.
- Reduced-motion preferences are respected.
- No paid API keys or secrets are required for the current site.
