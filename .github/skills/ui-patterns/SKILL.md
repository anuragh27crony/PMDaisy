---
description: UI component patterns using Radix UI primitives with shadcn/ui styling in PM Daisy
applyTo: "src/app/components/**"
---

# UI Patterns Skill

This skill documents the Radix UI + shadcn/ui component patterns used in PM Daisy.

## Component Library Location

Base UI primitives are in `src/app/components/ui/`. These are shadcn/ui-style wrappers around Radix UI primitives.

## Available Components

| Component | Radix Primitive | Usage |
|-----------|-----------------|-------|
| `accordion.tsx` | `@radix-ui/react-accordion` | Collapsible content sections |
| `alert-dialog.tsx` | `@radix-ui/react-alert-dialog` | Destructive action confirmations |
| `button.tsx` | Native + CVA | Primary action triggers |
| `checkbox.tsx` | `@radix-ui/react-checkbox` | Multi-select options |
| `dialog.tsx` | `@radix-ui/react-dialog` | Modal overlays |
| `dropdown-menu.tsx` | `@radix-ui/react-dropdown-menu` | Context menus |
| `popover.tsx` | `@radix-ui/react-popover` | Floating content |
| `select.tsx` | `@radix-ui/react-select` | Dropdown selection |
| `tabs.tsx` | `@radix-ui/react-tabs` | Tab navigation |
| `tooltip.tsx` | `@radix-ui/react-tooltip` | Hover hints |

## Styling Utilities

```typescript
import { cn } from '@/app/components/ui/utils';
import { cva, type VariantProps } from 'class-variance-authority';
```

### cn() - Class Name Merger
Combines Tailwind classes with conflict resolution:
```typescript
cn('px-4 py-2', 'px-6') // → 'py-2 px-6'
cn('text-red-500', className) // Allows overrides
```

### cva() - Class Variance Authority
Define component variants:
```typescript
const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white',
        outline: 'border border-input bg-transparent',
        ghost: 'hover:bg-accent',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);
```

## Usage Patterns

### Button with Variants
```typescript
import { Button } from '@/app/components/ui/button';

<Button variant="outline" size="sm">Click me</Button>
```

### Dialog (Modal)
```typescript
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/dialog';

<Dialog>
  <DialogTrigger asChild>
    <Button>Open</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Modal Title</DialogTitle>
    </DialogHeader>
    {/* Content */}
  </DialogContent>
</Dialog>
```

### Select Dropdown
```typescript
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';

<Select value={value} onValueChange={setValue}>
  <SelectTrigger>
    <SelectValue placeholder="Choose..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### Tabs
```typescript
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

## Theme Colors (Project-Specific)

**Important**: PM Daisy does NOT use CSS variables for theme colors. Colors come from React Context:

```typescript
const { activeColors } = useAppContext();

// Use inline styles for theme colors
<div style={{ backgroundColor: activeColors[3] }}>
  Darkest color (Level 3)
</div>
```

Color levels:
- `activeColors[3]` - Darkest (IC work)
- `activeColors[2]` - Medium (dedicated team)
- `activeColors[1]` - Lightest (external resources)

## Animation Integration

Combine with `motion/react`:
```typescript
import { motion } from 'motion/react';
import { Button } from '@/app/components/ui/button';

const MotionButton = motion.create(Button);

<MotionButton
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Animated Button
</MotionButton>
```

## Icons

Use Lucide React for icons:
```typescript
import { ChevronDown, Check, X } from 'lucide-react';

<Button>
  <Check className="mr-2 h-4 w-4" />
  Confirm
</Button>
```

## Accessibility

All Radix UI components include:
- Keyboard navigation (Tab, Enter, Escape, Arrow keys)
- ARIA attributes
- Focus management
- Screen reader support

No additional configuration needed.
