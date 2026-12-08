# Tanstack Start Starter

**Full-stack React apps with type-safe routing and zero boilerplate.**

[![TanStack Start](https://img.shields.io/badge/TanStack_Start-1.x-blue?logo=react)](https://tanstack.com/start)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Uses pnpm](https://img.shields.io/badge/pnpm-12.x-orange?logo=pnpm)](https://pnpm.io/)

## What's included

- **[TanStack Start](https://tanstack.com/start)** — full-stack React meta-framework with type-safe routing and server functions
- **[TanStack Query](https://tanstack.com/query)** — server-state management, SSR-integrated with the router
- **[ui-sdk](https://ui-sdk.dev/) + [Tailwind CSS v4](https://tailwindcss.com/)** — accessible, agent-operable components with ui-sdk's default theme, and Tailwind for layout
- **React 19** — latest React with TanStack Query and Router devtools
- **Strict TypeScript, Oxfmt, Oxlint** — fast DX with import, package, and Tailwind class sorting
- **[Claude Code](https://claude.ai/code) skills** — AI-assisted development with context-aware guidance

## Prerequisites

- Node.js matching `.node-version`, currently `26`
- pnpm 12.3.4, pinned via `packageManager` in `package.json`

## Quick start

```bash
npx degit AdiRishi/tanstack-start-starter my-app
cd my-app
cp .env.example .env.local
pnpm install
pnpm dev
```

The app runs at `http://localhost:8080`.

Keep local environment values in `.env.local`, which Git ignores. Add variable names and safe placeholders to `.env.example`. Variables prefixed with `VITE_` are public and must not contain secrets.

## Tech stack

| Layer     | Technology                              |
| --------- | --------------------------------------- |
| Framework | TanStack Start (React 19 + Vite)        |
| Routing   | TanStack Router (type-safe, file-based) |
| Data      | TanStack Query (SSR-integrated)         |
| UI        | ui-sdk (`@ui-sdk/react`) + `web.css`    |
| Styling   | Tailwind CSS v4                         |
| Testing   | Vitest + Testing Library                |
| Language  | TypeScript (strict)                     |

## Project structure

```
src/
  routes/                     → File-based routes (TanStack Router)
  lib/
    app-provider.tsx          → App-wide provider wrapper (extension point)
  global-styles/tailwind.css  → ui-sdk theme and Tailwind setup — set `--ui-*` tokens here to customize
```

## Scripts

| Command          | Description                 |
| ---------------- | --------------------------- |
| `pnpm dev`       | Vite dev server             |
| `pnpm build`     | Production build            |
| `pnpm test`      | Run tests                   |
| `pnpm typecheck` | Type check with tsc         |
| `pnpm check`     | Format + lint with auto-fix |

## Testing

Frontend tests use Vitest, jsdom, React Testing Library, jest-dom matchers, and user-event.

## Resources

- [TanStack Start docs](https://tanstack.com/start)
- [TanStack Router](https://tanstack.com/router)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [ui-sdk](https://ui-sdk.dev/docs/react)
