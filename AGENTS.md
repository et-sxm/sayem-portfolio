# Shared Agent Instructions

This workspace is shared by multiple coding agents. Read this file before editing.

## Preferred workflow
Claude Desktop's integrated Code tab is the primary coding interface. The standalone terminal Claude Code CLI is not part of the normal authoring workflow. Other agents may work in this repository when explicitly selected.

## Stack
Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), Motion, Three.js, React Three Fiber, Drei, Lucide and Playwright.

## Rules
- Work inside this repository only.
- Use npm; do not install global project dependencies.
- Never work from C:\Windows\System32.
- Do not invent portfolio biography, achievements, metrics or project claims.
- Do not design or replace the starter page until the design brief is approved.
- Maintain responsive, accessible and performant UI.
- Respect reduced-motion preferences; lazy-load 3D and provide a non-3D fallback.
- Run lint, typecheck, production build and Playwright tests before considering work complete.
- No paid services, API credits, publishing or deployment without explicit approval.
- Keep secrets out of Git and source files.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
