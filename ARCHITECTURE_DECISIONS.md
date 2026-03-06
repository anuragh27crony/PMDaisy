# PM Daisy - Architectural Decision Log

> This document captures all architectural decisions made during the development of PM Daisy, a Product Manager Assessment Tool.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technical Stack Decisions](#technical-stack-decisions)
3. [Architecture Decisions](#architecture-decisions)
4. [Testing Strategy](#testing-strategy)
5. [File Structure](#file-structure)
6. [Decision Timeline](#decision-timeline)

---

## Project Overview

**PM Daisy** is a web-based assessment tool that helps Product Managers visualize their role across 10 dimensions of product management. Users answer questions about their involvement in each workstream, and the application generates a "Daisy Chart" visualization showing their PM profile.

### Core Features

- **Assessment Questionnaire**: 10 workstreams with 4 involvement levels each
- **Daisy Chart Visualization**: SVG-based radial chart showing the assessment results
- **Color Themes**: 7 different color palettes to customize the visualization
- **Preset Profiles**: Pre-configured PM profiles (Startup Founder, Balanced PM, Task Manager)
- **Export Functionality**: Download chart as PNG or JPEG
- **Responsive Design**: Mobile-first design with tablet and desktop views

---

## Technical Stack Decisions

### ADR-001: Frontend Framework - React 18

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need to build a modern, interactive web application with complex state management and dynamic UI updates.

**Decision**: Use React 18 with TypeScript.

**Rationale**:
- React is the most widely adopted frontend framework with excellent ecosystem support
- TypeScript provides type safety and better developer experience
- React 18's concurrent features improve performance for complex UI interactions
- Large community and extensive documentation
- Easy to find developers familiar with the stack

**Consequences**:
- (+) Excellent tooling and ecosystem
- (+) Easy testing with React Testing Library
- (+) Strong TypeScript integration
- (-) Requires build step (handled by Vite)

---

### ADR-002: Build Tool - Vite

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need a fast, modern build tool for development and production builds.

**Decision**: Use Vite 6.x as the build tool.

**Rationale**:
- Fastest development server with HMR (Hot Module Replacement)
- Native ES modules support
- Optimized production builds with Rollup
- First-class TypeScript support
- Built-in support for React and CSS frameworks

**Consequences**:
- (+) Near-instant dev server startup
- (+) Fast HMR updates
- (+) Small production bundles
- (-) Different behavior between dev and prod (minimal)

---

### ADR-003: Styling - Tailwind CSS 4

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need a maintainable, scalable CSS solution for a component-based UI.

**Decision**: Use Tailwind CSS 4 with utility-first approach.

**Rationale**:
- Utility-first approach reduces CSS bloat
- Excellent responsive design utilities
- Built-in design system with consistent spacing and colors
- Easy theming and customization
- No CSS naming conventions needed (BEM, etc.)

**Consequences**:
- (+) Fast development with utility classes
- (+) Consistent design system
- (+) Small production builds with purging
- (-) HTML can be verbose with many classes

---

### ADR-004: UI Components - Radix UI + shadcn/ui patterns

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need accessible, unstyled UI primitives that can be customized.

**Decision**: Use Radix UI primitives with shadcn/ui-style components.

**Rationale**:
- Radix UI provides accessible, unstyled components
- Full control over styling
- Excellent keyboard navigation and ARIA support
- Works seamlessly with Tailwind CSS

**Consequences**:
- (+) Fully accessible components out of the box
- (+) Complete control over styling
- (+) No CSS conflicts or overrides needed
- (-) More initial setup than styled component libraries

---

### ADR-005: Routing - React Router 7

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Application requires client-side routing for multiple views.

**Decision**: Use React Router 7 for client-side routing.

**Rationale**:
- Most popular routing solution for React
- Simple API with hooks
- Supports nested routes and layouts
- Good TypeScript support

**Routes Structure**:
```
/ → Redirects to /assess
/assess → Assessment questionnaire
/chart → Daisy chart visualization
/settings → Color themes and presets
```

**Consequences**:
- (+) Familiar API for React developers
- (+) Flexible routing patterns
- (+) Good documentation

---

### ADR-006: State Management - React Context

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need to share state across multiple components (answers, colors, progress).

**Decision**: Use React Context API for global state management.

**Rationale**:
- Application state is relatively simple
- No need for external state management libraries (Redux, Zustand, etc.)
- Built into React, reducing bundle size
- Easy to test and understand

**State Shape**:
```typescript
{
  answers: Record<number, number[]>;  // workstream ID → selected levels
  activeColorIndex: number;
  activeColors: { 1: string, 2: string, 3: string };
  progress: number;
}
```

**Consequences**:
- (+) No additional dependencies
- (+) Simple mental model
- (+) Easy to test with custom wrapper
- (-) May cause unnecessary re-renders (acceptable for this app size)

---

### ADR-007: Animation Library - Framer Motion

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need smooth animations for UI transitions and chart interactions.

**Decision**: Use Framer Motion (motion) for animations.

**Rationale**:
- Declarative animation API
- Excellent React integration
- Supports both CSS and JavaScript animations
- Gesture support for interactive elements

**Consequences**:
- (+) Professional-quality animations
- (+) Easy to implement
- (-) Adds ~17KB to bundle (acceptable trade-off)

---

### ADR-008: Testing Framework - Vitest + React Testing Library

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need comprehensive testing solution for unit and integration tests.

**Decision**: Use Vitest with React Testing Library.

**Rationale**:
- Vitest is Vite-native, sharing configuration and transforms
- API compatible with Jest (familiar to most developers)
- React Testing Library promotes testing user behavior over implementation
- Fast parallel test execution

**Test Coverage Strategy**:
- Unit tests for data utilities and context
- Component tests for UI components
- Integration tests for user flows

**Consequences**:
- (+) Fast test execution
- (+) Seamless Vite integration
- (+) Tests user behavior, not implementation details
- (-) Requires jsdom for DOM testing

---

### ADR-009: Chart Visualization - Custom SVG

**Date**: 2026-03-05  
**Status**: Accepted

**Context**: Need to render a unique "Daisy Chart" visualization.

**Decision**: Implement custom SVG-based chart component.

**Rationale**:
- Standard charting libraries don't support this radial segment design
- Full control over appearance and animation
- SVG allows export to PNG/JPEG
- Better performance than canvas for this use case

**Implementation Details**:
- 10 segments (one per workstream)
- 3 concentric bands per segment (levels 1, 2, 3)
- Labels positioned around the perimeter
- Animated fill transitions

**Consequences**:
- (+) Exact design match to requirements
- (+) Easy export functionality
- (+) Smooth animations
- (-) More code to maintain than using a library

---

## Architecture Decisions

### ADR-010: Component Structure

**Date**: 2026-03-05  
**Status**: Accepted

**Decision**: Organize components by feature/layer:

```
src/
├── app/
│   ├── components/     # Reusable UI components
│   │   ├── ui/         # Base UI primitives (shadcn/ui)
│   │   ├── DaisyChart.tsx
│   │   ├── Layout.tsx
│   │   └── Questionnaire.tsx
│   ├── views/          # Page-level components
│   │   ├── AssessView.tsx
│   │   ├── ChartView.tsx
│   │   └── SettingsView.tsx
│   ├── context.tsx     # Global state
│   ├── data.ts         # Static data (workstreams, answers, presets)
│   └── routes.tsx      # Route configuration
├── styles/             # Global styles
└── test/               # Test utilities
```

**Rationale**:
- Clear separation of concerns
- Easy to navigate codebase
- Scalable as application grows

---

### ADR-011: Responsive Design Strategy

**Date**: 2026-03-05  
**Status**: Accepted

**Decision**: Mobile-first responsive design with breakpoints:
- Mobile: < 768px (bottom navigation, stacked layout)
- Tablet: 768px - 1023px (bottom navigation, wider cards)
- Desktop: ≥ 1024px (side-by-side layout with chart always visible)

**Implementation**:
- Tailwind CSS responsive prefixes (md:, lg:)
- Mobile: Bottom tab navigation
- Desktop: Assessment + Chart side-by-side, Settings inline below

---

## Testing Strategy

### Test Coverage Overview

| Component | Unit Tests | Integration Tests | Total |
|-----------|-----------|-------------------|-------|
| data.ts | 18 | - | 18 |
| context.tsx | 13 | - | 13 |
| Questionnaire | 9 | 4 | 13 |
| DaisyChart | 10 | - | 10 |
| ChartView | 9 | - | 9 |
| SettingsView | 10 | 3 | 13 |
| AssessView | 6 | - | 6 |
| Layout | 8 | - | 8 |
| Integration | - | 9 | 9 |
| **Total** | **83** | **9** | **92** |

### Testing Principles

1. **Test Behavior, Not Implementation**: Focus on what users see and do
2. **Meaningful Assertions**: Each test validates specific functionality
3. **Fast Tests**: All tests run in < 10 seconds
4. **Isolated Tests**: Each test is independent

---

## File Structure

```
Figma_Design/
├── index.html              # Entry point
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # Node-specific TS config
├── vite.config.ts          # Vite configuration
├── vitest.config.ts        # Test configuration
├── public/
│   └── favicon.svg         # App icon
└── src/
    ├── main.tsx            # React entry point
    ├── app/
    │   ├── App.tsx         # Root component
    │   ├── context.tsx     # Global state provider
    │   ├── context.test.tsx
    │   ├── data.ts         # Static data
    │   ├── data.test.ts
    │   ├── routes.tsx      # Route definitions
    │   ├── integration.test.tsx
    │   ├── components/
    │   │   ├── DaisyChart.tsx
    │   │   ├── DaisyChart.test.tsx
    │   │   ├── Layout.tsx
    │   │   ├── Layout.test.tsx
    │   │   ├── Questionnaire.tsx
    │   │   ├── Questionnaire.test.tsx
    │   │   └── ui/         # shadcn/ui components
    │   └── views/
    │       ├── AssessView.tsx
    │       ├── AssessView.test.tsx
    │       ├── ChartView.tsx
    │       ├── ChartView.test.tsx
    │       ├── SettingsView.tsx
    │       └── SettingsView.test.tsx
    ├── styles/
    │   ├── index.css       # CSS entry point
    │   ├── tailwind.css    # Tailwind imports
    │   ├── theme.css       # CSS variables
    │   └── fonts.css       # Font imports
    └── test/
        ├── setup.ts        # Test setup
        └── test-utils.tsx  # Test utilities
```

---

## Decision Timeline

| Date | Decision | ADR |
|------|----------|-----|
| 2026-03-05 | Chose React 18 + TypeScript | ADR-001 |
| 2026-03-05 | Chose Vite as build tool | ADR-002 |
| 2026-03-05 | Chose Tailwind CSS 4 | ADR-003 |
| 2026-03-05 | Chose Radix UI + shadcn/ui | ADR-004 |
| 2026-03-05 | Chose React Router 7 | ADR-005 |
| 2026-03-05 | Chose React Context for state | ADR-006 |
| 2026-03-05 | Chose Framer Motion for animations | ADR-007 |
| 2026-03-05 | Chose Vitest + RTL for testing | ADR-008 |
| 2026-03-05 | Implemented custom SVG chart | ADR-009 |
| 2026-03-05 | Defined component structure | ADR-010 |
| 2026-03-05 | Defined responsive strategy | ADR-011 |

---

## Design V2 Updates (2026-03-06)

### ADR-012: Questionnaire UX - Swipeable Card Carousel

**Date**: 2026-03-06  
**Status**: Accepted  
**Branch**: `design-v2`

**Context**: Figma designs introduced a new carousel-based questionnaire UX.

**Decision**: Replace scrollable accordion list with single-card swipeable carousel.

**Rationale**:
- Mobile-first UX improvement
- Better focus on one workstream at a time
- Touch-friendly swipe gestures via Framer Motion
- Progress indicator dots provide clear navigation state

**Implementation**:
- `AnimatePresence` with `motion.div` for smooth transitions
- `drag="x"` with swipe power detection
- Step indicator dots (clickable)
- Back/Next navigation buttons

---

### ADR-013: Chart Title Global State

**Date**: 2026-03-06  
**Status**: Accepted  
**Branch**: `design-v2`

**Context**: Chart title needs to be accessible from multiple components.

**Decision**: Move `chartTitle` to global AppContext.

**Rationale**:
- Title displayed in sidebar chart and exportable SVG
- Needs persistence across route navigation
- Inline editable from both AssessView and ChartView

**State Addition**:
```typescript
chartTitle: string;            // Default: "My PM Daisy"
setChartTitle: (title: string) => void;
```

---

### ADR-014: DaisyChart Size Increase

**Date**: 2026-03-06  
**Status**: Accepted  
**Branch**: `design-v2`

**Context**: Figma designs show larger chart for better label readability.

**Decision**: Increase SVG viewBox from 600×600 to 800×800.

**Rationale**:
- Better label spacing and readability
- Higher quality exports
- Title embedded in SVG for export fidelity

---

### ADR-015: Simplified Chart Download

**Date**: 2026-03-06  
**Status**: Accepted  
**Branch**: `design-v2`

**Context**: Figma designs show single "Save Chart" button instead of format options.

**Decision**: Remove format dropdown; single PNG export at 3× resolution.

**Rationale**:
- Simpler UI reduces cognitive load
- PNG with white background is preferred format
- High-resolution export suitable for sharing

---

## Updated Test Coverage (Design V2)

| Component | Unit Tests | Integration Tests | Total |
|-----------|-----------|-------------------|-------|
| data.ts | 18 | - | 18 |
| context.tsx | 16 | - | 16 |
| Questionnaire | 16 | - | 16 |
| DaisyChart | 10 | - | 10 |
| ChartView | 10 | - | 10 |
| SettingsView | 10 | - | 10 |
| AssessView | 6 | - | 6 |
| Layout | 8 | - | 8 |
| Integration | - | 9 | 9 |
| **Total** | **94** | **9** | **103** |

---

## Updated Decision Timeline

| Date | Decision | ADR |
|------|----------|-----|
| 2026-03-05 | Chose React 18 + TypeScript | ADR-001 |
| 2026-03-05 | Chose Vite as build tool | ADR-002 |
| 2026-03-05 | Chose Tailwind CSS 4 | ADR-003 |
| 2026-03-05 | Chose Radix UI + shadcn/ui | ADR-004 |
| 2026-03-05 | Chose React Router 7 | ADR-005 |
| 2026-03-05 | Chose React Context for state | ADR-006 |
| 2026-03-05 | Chose Framer Motion for animations | ADR-007 |
| 2026-03-05 | Chose Vitest + RTL for testing | ADR-008 |
| 2026-03-05 | Implemented custom SVG chart | ADR-009 |
| 2026-03-05 | Defined component structure | ADR-010 |
| 2026-03-05 | Defined responsive strategy | ADR-011 |
| 2026-03-06 | Swipeable card carousel | ADR-012 |
| 2026-03-06 | Chart title global state | ADR-013 |
| 2026-03-06 | DaisyChart size increase | ADR-014 |
| 2026-03-06 | Simplified chart download | ADR-015 |

---

## Future Considerations

1. **Data Persistence**: Consider localStorage or backend API for saving assessments
2. **Authentication**: User accounts for saved assessments
3. **Sharing**: Generate shareable links or embed codes
4. **Analytics**: Track usage patterns
5. **Accessibility Audit**: Full WCAG compliance review
6. **Performance**: Code splitting, lazy loading for larger features
7. **i18n**: Internationalization support

---

*Last Updated: 2026-03-06*
