# Design V2 Decision Log

> Generated: March 6, 2026
> Branch: `design-v2`
> Source: Figma designs from `figma_designs/` folder

## Executive Summary

This document logs all architectural and design decisions made during the Design V2 implementation based on the latest Figma specifications.

---

## Decision Points

### 1. State Management: Chart Title Global State

**Decision**: Move `chartTitle` and `setChartTitle` from local component state to global AppContext.

**Rationale**:
- The chart title needs to be accessible from both the ChartView component and the DaisyChart SVG
- On desktop layout, the chart is rendered in a sidebar while input may be elsewhere
- Global state enables title persistence across route navigation

**Implementation**:
- Add `chartTitle: string` and `setChartTitle: (title: string) => void` to `AppContextType`
- Default value: `"My PM Daisy"`

**Impact**: Context API changes, test updates required

---

### 2. Questionnaire UX: Swipeable Card Carousel

**Decision**: Replace the current scrollable accordion list with a single-card swipeable carousel.

**Rationale**:
- Mobile-first UX improvement from Figma designs
- Better focus on one workstream at a time
- Touch-friendly swipe gestures via Framer Motion (already a dependency)
- Progress indicator dots provide clear navigation state

**Implementation**:
- Use `AnimatePresence` with `motion.div` for smooth transitions
- Add `drag="x"` with swipe detection
- Step indicators with clickable dots
- Back/Next navigation buttons

**Impact**: Major component rewrite, enhanced mobile experience

---

### 3. DaisyChart: Size Increase & Title Support

**Decision**: Increase SVG viewBox from 600x600 to 800x800 and add embedded title support.

**Rationale**:
- Larger canvas provides better label spacing and readability
- Title embedded in SVG ensures proper rendering in exported images
- Font import for Inter ensures consistent typography

**Implementation**:
- Update `size` constant from 600 to 800
- Add optional `title` prop to display at top of SVG
- Adjust radius and padding proportionally

**Impact**: Larger exported images with better quality

---

### 4. ChartView: Inline Editable Title

**Decision**: Replace separate input field with inline click-to-edit title button.

**Rationale**:
- Cleaner UI from Figma design
- More intuitive interaction pattern
- Title becomes part of the chart header area

**Implementation**:
- Use `useState` for `isEditingTitle` toggle
- Dashed border button that transforms to input on click
- Auto-focus and blur/enter handlers for confirmation

**Impact**: Improved UX with fewer form elements

---

### 5. ChartView: Simplified Download

**Decision**: Replace PNG/JPEG options with single "Save Chart" button (PNG only).

**Rationale**:
- Simplifies UI per Figma design
- PNG with white background is preferred for sharing
- Removes decision fatigue for users

**Implementation**:
- Single download button using PNG format
- 3x scale for high-resolution output
- Filename based on chart title

**Impact**: Cleaner interface, reduced code complexity

---

## Technical Choices

| Choice | Selection | Justification |
|--------|-----------|---------------|
| Animation Library | `motion/react` (Framer Motion) | Already in use, mature, well-documented |
| State Management | React Context | Sufficient for app scope, no Redux needed |
| Styling | Tailwind CSS | Consistent with project, rapid iteration |
| Testing | Vitest + React Testing Library | Already configured, fast, standard |
| Build Tool | Vite | Already configured, fast HMR |

---

## Files Modified

### Core Files
1. `src/app/context.tsx` - Add chartTitle state
2. `src/app/components/DaisyChart.tsx` - Size increase, title prop
3. `src/app/components/Questionnaire.tsx` - Swipeable carousel
4. `src/app/views/ChartView.tsx` - Inline title, simplified download

### Test Files
1. `src/app/context.test.tsx` - Add chartTitle tests
2. `src/app/components/DaisyChart.test.tsx` - Update size/title tests
3. `src/app/components/Questionnaire.test.tsx` - Update for carousel
4. `src/app/views/ChartView.test.tsx` - Update for new UI

---

## Backward Compatibility

- No breaking changes to data structures
- All existing workstream/answer data remains valid
- Color palettes and presets unchanged
- Route structure unchanged

---

## Testing Strategy

1. **Unit Tests**: All context functions and computed values
2. **Component Tests**: Render and interaction testing
3. **Integration Tests**: End-to-end user flows
4. **Manual Validation**: Browser testing at multiple breakpoints

---

## Validation Results

### Automated Tests
- **Total Tests**: 103 tests
- **Status**: ✅ All passing
- **Duration**: ~7s

### Browser Validation (Chrome DevTools)
| Feature | Status | Notes |
|---------|--------|-------|
| Carousel Navigation | ✅ | Step dots, Back/Next buttons work |
| Multi-select Answers | ✅ | Multiple levels selectable per workstream |
| Editable Title | ✅ | Click-to-edit, Enter to confirm |
| Color Theme Switch | ✅ | All 7 palettes render correctly |
| DaisyChart Rendering | ✅ | 800x800 SVG, labels positioned correctly |
| Chart Download | ✅ | Save Chart button present |
| Route Navigation | ✅ | /assess, /chart, /settings all load |

### Known Behavior (Not a Bug)
- State resets on direct URL navigation (React Context doesn't persist)
- This is expected; users typically navigate via app links

---

## TypeScript Fixes Applied

During build validation, fixed 4 TypeScript errors:
1. Unused `e` parameter → changed to `_e`
2. `ringColor` not valid CSS → changed to `'--tw-ring-color'` CSS variable

---

## Rollback Plan

If issues arise, revert to main branch:
```bash
git checkout main
```

The `design-v2` branch preserves all changes for future reference.
