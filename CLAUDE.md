# Portfolio Workspace

## Primary development interface
Use Claude Desktop's integrated Code tab for coding sessions. Do not use the standalone terminal Claude Code CLI for project authoring unless explicitly requested.

## Project baseline
- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.
- shadcn/ui (Base UI), Motion for React, GSAP with @gsap/react, Lenis, Three.js, React Three Fiber, Drei and Vanta.js.
- Playwright for browser and responsive testing.
- Use npm and keep dependencies local to this project.

## Animation and interaction architecture
- Use Motion for small component-level transitions and UI state changes.
- Use GSAP and @gsap/react for complex timelines, scroll-triggered sequences, SVG animation and carefully orchestrated hero reveals. Register GSAP plugins explicitly and scope animations with useGSAP.
- Do not animate the same element with Motion and GSAP at the same time. Choose one owner per animated element.
- Use Lenis only if it improves the actual experience. Keep native scrolling usable, support anchor links, preserve keyboard navigation and honor prefers-reduced-motion. If combining Lenis with GSAP ScrollTrigger, use the official shared ticker integration and clean up ticker listeners.
- Use Vanta only as an optional, isolated background enhancement after testing the chosen effect against the installed Three.js version in a real browser. Vanta's upstream package is old; do not assume compatibility. Lazy-load it, destroy the effect on unmount, provide a static CSS fallback, and disable it on constrained/mobile devices or when reduced motion is requested.
- Avoid running multiple independent animation frame loops for the same scene. Keep GPU use and bundle size under control.

## Working rules
- Work only inside this project directory unless explicitly authorized.
- Never use C:\Windows\System32 as a project working directory.
- Inspect existing files and package versions before changing dependencies.
- Do not replace the starter page or invent portfolio content until the design brief is approved.
- Prefer accessible semantic HTML, keyboard support, visible focus, sufficient contrast and responsive layouts.
- Respect prefers-reduced-motion. Keep animation purposeful, not decorative everywhere.
- Lazy-load 3D scenes; provide a static fallback and reduce GPU work on mobile.
- Run npm run lint, npm run typecheck, npm run build and npm run test:e2e after meaningful changes.
- Do not put API keys, tokens or personal secrets in source control.
- Prefer free and open-source services. Do not create paid accounts, purchase credits or enable paid services.
- Do not deploy, publish, connect a domain or change external accounts without explicit approval.
