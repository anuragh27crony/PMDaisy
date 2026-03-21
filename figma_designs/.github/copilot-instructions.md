# PM Daisy Figma Build - Copilot Instructions

> Figma-derived PM Daisy implementation workspace (React/TypeScript/Vite/Tailwind)

## Quick Start Commands

```bash
npm install         # Install dependencies
npx vite            # Start dev server
npm run build       # Production build
```

## Architecture Overview

**Stack**: React 18 + TypeScript + Vite 6 + Tailwind CSS 4

| Folder | Purpose |
|--------|---------|
| `src/app/components/` | Reusable UI components and layout |
| `src/app/components/ui/` | Base primitives (Radix UI + shadcn style wrappers) |
| `src/app/views/` | Route-level screens |
| `src/app/context.tsx` | Global app state via React Context |
| `src/app/data.ts` | Workstreams, answers, presets, and color palettes |
| `src/app/routes.tsx` | React Router configuration |
| `src/styles/` | Global styles and theme files |

**Routes**: `/assess`, `/chart`, `/settings`

## Project-Specific Patterns

### State Shape

```typescript
answers: Record<number, number[]>
activeColorIndex: number
activeColors: { 1: string, 2: string, 3: string }
progress: number
chartTitle: string
```

### Core Conventions

- Use TypeScript React components and keep props typed.
- Access shared state via `useAppContext()`.
- Keep styling in Tailwind utility classes.
- Theme colors are selected from context data and applied in component logic.
- Use `motion/react` for animations and `lucide-react` for icons.

## Pitfalls To Avoid

- Do not bypass `AppProvider` when rendering app routes.
- Keep answer selections multi-select (`number[]`) per workstream.
- Keep route changes aligned with `src/app/routes.tsx` and layout nesting.

## Customization Structure

- Agent index: `.github/AGENTS.md`
- Skill index: `.github/SKILLS.md`
- Prompt index: `.github/PROMPTS.md`
- Scoped instructions: `.github/instructions/*.instructions.md`
