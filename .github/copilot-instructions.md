# PM Daisy - Copilot Instructions

> Product Manager Assessment Tool - React/TypeScript/Vite/Tailwind

## Quick Start Commands

```bash
npm run dev          # Start dev server (Vite HMR)
npm run test         # Run tests in watch mode (Vitest)
npm run test:run     # Run tests once
npm run build        # TypeScript check + production build
npm run lint         # TypeScript type checking only
```

## Architecture Overview

**Stack**: React 18 + TypeScript + Vite 6 + Tailwind CSS 4 + Vitest

| Folder | Purpose |
|--------|---------|
| `src/app/components/` | Reusable UI components |
| `src/app/components/ui/` | Base primitives (shadcn/ui + Radix UI) |
| `src/app/views/` | Page-level route components |
| `src/app/context.tsx` | Global state via React Context |
| `src/app/data.ts` | Static data structures (workstreams, answers, presets, colorPalettes) |
| `src/app/routes.tsx` | React Router 7 configuration |
| `src/styles/` | Global CSS (Tailwind, fonts, theme) |
| `src/test/` | Test setup and utilities |

**Routes**: `/assess` (questionnaire), `/chart` (visualization), `/settings` (themes)

## Project-Specific Patterns

### State Structure

```typescript
answers: Record<number, number[]>  // workstream ID → array of selected levels
activeColorIndex: number           // current palette index (0-6)
activeColors: { 1: string, 2: string, 3: string }  // hex colors by level
progress: number                   // computed % complete
```

### Involvement Levels (Core Concept)

Each workstream has 4 involvement levels that map to visual intensity:

| Level | Meaning | Visualization |
|-------|---------|---------------|
| 3 | "I do it myself" (IC work) | Inner ring, darkest |
| 2 | "Dedicated team" | Middle ring |
| 1 | "External resources" | Outer ring, lightest |
| 0 | "Don't oversee" | Empty (not shown) |

### Component Conventions

- Use `React.FC` with TypeScript interfaces for props
- Consume state via `useAppContext()` hook (auto-throws if outside provider)
- Style with Tailwind utility classes
- Theme colors injected via inline styles from context (not CSS variables)
- Animations use `motion/react` (Framer Motion)
- Icons from `lucide-react`

### Testing Conventions

- **Colocate tests**: `Component.tsx` → `Component.test.tsx`
- **Use test wrapper**: Import `render` from `@/test/test-utils` (provides AppProvider + BrowserRouter)
- **Focus on behavior**: Test user interactions, not implementation
- **Required mocks in setup.ts**: `matchMedia`, `ResizeObserver`, `URL.createObjectURL`

Example:
```typescript
import { render, screen, fireEvent } from '@/test/test-utils';

it('shows workstream title', () => {
  render(<Questionnaire />);
  expect(screen.getByText('Customer Research')).toBeInTheDocument();
});
```

## How to Add Features

### New UI Component

1. Create `src/app/components/MyComponent.tsx`
2. Create `src/app/components/MyComponent.test.tsx`
3. Use `useAppContext()` for state access
4. Use Tailwind + inline theme colors

### New View/Page

1. Create `src/app/views/MyView.tsx` + test file
2. Add route in `src/app/routes.tsx`
3. Export from Layout if needed

### New Workstream Data

Modify `src/app/data.ts` - includes `workstreams`, `answers`, `presets`, `colorPalettes`

## Pitfalls to Avoid

- **Don't use CSS variables for theme colors** - colors come from context inline styles
- **Don't render settings separately on desktop** - it's embedded in AssessView for lg+ screens
- **Don't forget test wrapper** - tests fail without AppProvider context
- **Multi-select, not single-select** - each workstream can have multiple levels selected (stored as array)

## Dependencies of Note

- `recharts` - available but Daisy chart is custom SVG
- `motion/react` - animations (not "framer-motion")
- `@radix-ui/*` - accessible primitives
- `class-variance-authority` + `clsx` + `tailwind-merge` - styling utilities
