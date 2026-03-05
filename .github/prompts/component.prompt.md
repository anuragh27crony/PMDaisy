---
description: Scaffold a new React component with test file and proper project conventions
---

# Create Component: {{componentName}}

Generate a new component following PM Daisy conventions.

## Instructions

1. **Create the component file** at `src/app/components/{{componentName}}.tsx`:

```typescript
import React from 'react';
import { useAppContext } from '@/app/context';

interface {{componentName}}Props {
  // Define props here
}

export const {{componentName}}: React.FC<{{componentName}}Props> = (props) => {
  const { activeColors } = useAppContext();

  return (
    <div className="flex flex-col gap-4">
      {/* Component content */}
    </div>
  );
};
```

2. **Create the test file** at `src/app/components/{{componentName}}.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import { {{componentName}} } from './{{componentName}}';

describe('{{componentName}}', () => {
  it('renders without crashing', () => {
    render(<{{componentName}} />);
    // Add assertions
  });
});
```

## Project Conventions to Follow

- Use `React.FC` with TypeScript interfaces for props
- Access state via `useAppContext()` hook
- Style with Tailwind utility classes
- Theme colors via `activeColors` from context (not CSS variables)
- Animations with `motion/react` (import as `import { motion } from 'motion/react'`)
- Icons from `lucide-react`
- Tests use `@/test/test-utils` render wrapper (includes AppProvider + BrowserRouter)

## Checklist

- [ ] Component created with proper TypeScript types
- [ ] Test file created with at least one render test
- [ ] Uses `useAppContext()` if state needed
- [ ] Tailwind classes for styling
- [ ] Inline styles for theme colors from context
