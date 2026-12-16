# Portfolio

A personal portfolio project built with a modern React and Next.js stack.

## Development stack
- Next.js 16 App Router, React 19 and TypeScript
- Tailwind CSS 4 and shadcn/ui (Base UI)
- Motion for component-level animation
- GSAP and @gsap/react for advanced timelines and scroll-linked animation
- Lenis for optional smooth scrolling
- Three.js, React Three Fiber and Drei for custom 3D work
- Vanta.js as an optional background effect (subject to browser compatibility testing)
- Lucide icons
- Playwright for desktop and mobile browser tests

## Requirements
- Node.js 20.9 or newer
- npm

## Commands
```bash
npm run dev        # Start the local development server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript checks
npm run build      # Create a production build
npm run test:e2e   # Run desktop and mobile Playwright tests
```

The development server runs at http://localhost:3000.

## Project guidance
Read `CLAUDE.md` and `AGENTS.md` before making changes. The starter page is intentionally unchanged until the portfolio's visual direction and content are approved. Do not invent personal achievements, project metrics or biography details.

## Tooling
Playwright uses Chromium installed through `npx playwright install chromium`. Browser test reports and results are ignored by Git.

No paid APIs or services are required for the current project scaffold.
