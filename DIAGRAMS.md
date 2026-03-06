# PM Daisy - Architecture & Sequence Diagrams

This document contains architectural and sequence diagrams for the PM Daisy application.

---

## Table of Contents

1. [High-Level Architecture](#high-level-architecture)
2. [Component Architecture](#component-architecture)
3. [State Management Flow](#state-management-flow)
4. [User Flow Sequences](#user-flow-sequences)
5. [Data Flow](#data-flow)

---

## High-Level Architecture

```mermaid
graph TB
    subgraph "Browser"
        UI[React UI Layer]
        Router[React Router]
        Context[App Context]
        Components[Components]
    end
    
    subgraph "Build Tools"
        Vite[Vite Dev Server]
        TS[TypeScript Compiler]
        TW[Tailwind CSS]
    end
    
    subgraph "Static Assets"
        HTML[index.html]
        CSS[Compiled CSS]
        JS[Bundled JS]
        SVG[Favicon/Icons]
    end
    
    User((User)) --> UI
    UI --> Router
    Router --> Components
    Components --> Context
    
    Vite --> HTML
    TS --> JS
    TW --> CSS
    
    HTML --> UI
    CSS --> UI
    JS --> UI
```

---

## Component Architecture

```mermaid
graph TB
    subgraph "App Entry"
        Main[main.tsx]
        App[App.tsx]
    end
    
    subgraph "Providers"
        AppProvider[AppProvider]
        BrowserRouter[BrowserRouter]
    end
    
    subgraph "Layout"
        AppLayout[AppLayout]
        Header[Header]
        BottomNav[Bottom Navigation]
        Outlet[Route Outlet]
    end
    
    subgraph "Views"
        AssessView[AssessView]
        ChartView[ChartView]
        SettingsView[SettingsView]
    end
    
    subgraph "Components"
        Questionnaire[Questionnaire]
        DaisyChart[DaisyChart]
        ProgressBar[Progress Bar]
        ColorPicker[Color Palette Picker]
        PresetButtons[Preset Buttons]
    end
    
    Main --> App
    App --> AppProvider
    AppProvider --> BrowserRouter
    BrowserRouter --> AppLayout
    
    AppLayout --> Header
    AppLayout --> Outlet
    AppLayout --> BottomNav
    
    Outlet --> AssessView
    Outlet --> ChartView
    Outlet --> SettingsView
    
    AssessView --> ProgressBar
    AssessView --> Questionnaire
    
    ChartView --> DaisyChart
    
    SettingsView --> ColorPicker
    SettingsView --> PresetButtons
```

---

## State Management Flow

```mermaid
graph LR
    subgraph "AppContext State"
        Answers[answers: Record<number, number[]>]
        ColorIndex[activeColorIndex: number]
        Colors[activeColors: {1,2,3: string}]
        Progress[progress: number]
    end
    
    subgraph "Actions"
        HandleUpdate[handleUpdate]
        SetColorIndex[setActiveColorIndex]
        ApplyPreset[applyPreset]
        ApplyBalanced[applyBalancedPreset]
        HandleClear[handleClear]
    end
    
    subgraph "Consumers"
        Q[Questionnaire]
        DC[DaisyChart]
        AV[AssessView]
        SV[SettingsView]
    end
    
    HandleUpdate --> Answers
    SetColorIndex --> ColorIndex
    SetColorIndex --> Colors
    ApplyPreset --> Answers
    ApplyBalanced --> Answers
    HandleClear --> Answers
    
    Answers --> Progress
    Answers --> Q
    Answers --> DC
    Colors --> DC
    Colors --> Q
    Colors --> AV
    Progress --> AV
    ColorIndex --> SV
```

---

## User Flow Sequences

### Assessment Flow

```mermaid
sequenceDiagram
    participant U as User
    participant AV as AssessView
    participant Q as Questionnaire
    participant Ctx as AppContext
    participant DC as DaisyChart
    
    U->>AV: Opens /assess
    AV->>Q: Renders questionnaire
    Q->>Ctx: Reads current answers
    
    loop For each workstream
        U->>Q: Clicks answer option
        Q->>Ctx: handleUpdate(workstreamId, levels)
        Ctx->>Ctx: Updates answers state
        Ctx->>Ctx: Recalculates progress
        Ctx-->>AV: Progress updated
        Ctx-->>DC: Answers updated
        DC->>DC: Re-renders chart
        AV->>AV: Updates progress bar
    end
    
    Note over U,DC: When progress reaches 100%
    AV->>U: Auto-navigates to /chart (mobile)
```

### Preset Application Flow

```mermaid
sequenceDiagram
    participant U as User
    participant SV as SettingsView
    participant Ctx as AppContext
    participant Q as Questionnaire
    participant DC as DaisyChart
    
    U->>SV: Opens /settings
    U->>SV: Clicks "Startup Founder" preset
    SV->>Ctx: applyPreset(startupPresetData)
    Ctx->>Ctx: Converts preset to answers format
    Ctx->>Ctx: Sets all answers state
    Ctx-->>Q: Answers updated
    Ctx-->>DC: Answers updated
    Q->>Q: Re-renders with selections
    DC->>DC: Re-renders filled chart
```

### Color Theme Change Flow

```mermaid
sequenceDiagram
    participant U as User
    participant SV as SettingsView
    participant Ctx as AppContext
    participant DC as DaisyChart
    participant Q as Questionnaire
    
    U->>SV: Clicks "Ocean" palette
    SV->>Ctx: setActiveColorIndex(5)
    Ctx->>Ctx: Updates activeColorIndex
    Ctx->>Ctx: Updates activeColors
    Ctx-->>DC: Colors updated
    Ctx-->>Q: Colors updated
    DC->>DC: Re-renders with new colors
    Q->>Q: Re-renders badges with new colors
```

### Chart Export Flow

```mermaid
sequenceDiagram
    participant U as User
    participant CV as ChartView
    participant SVG as SVG Element
    participant Canvas as Canvas API
    participant Browser as Browser
    
    U->>CV: Clicks "Save as PNG"
    CV->>SVG: Gets SVG element by ID
    CV->>Canvas: Creates canvas (500×500 × 3 scale)
    CV->>SVG: Serializes SVG to XML string
    CV->>Canvas: Creates blob from SVG
    Canvas->>Canvas: Creates Image from blob
    Canvas->>Canvas: Draws image to canvas
    Canvas->>CV: Converts to data URL
    CV->>Browser: Creates download link
    Browser->>U: Downloads daisy-chart.png
```

---

## Data Flow

### Static Data Structure

```mermaid
graph TB
    subgraph "data.ts"
        WS[workstreams array]
        ANS[answers array]
        PR[presets array]
        CP[colorPalettes array]
    end
    
    subgraph "Workstream Object"
        WS --> WSID[id: number]
        WS --> WSTitle[title: string]
        WS --> WSShort[shortTitle: string]
        WS --> WSDesc[description: string]
    end
    
    subgraph "Answer Object"
        ANS --> ANSID[id: number]
        ANS --> ANSText[text: string]
        ANS --> ANSLevel[level: 0-3]
        ANS --> ANSLabel[label: string]
    end
    
    subgraph "Preset Object"
        PR --> PRName[name: string]
        PR --> PRDesc[description: string]
        PR --> PRData[data: Record<1-10, 0-3>]
    end
    
    subgraph "ColorPalette Object"
        CP --> CPName[name: string]
        CP --> CPColors[colors: {1,2,3: hex}]
    end
```

### Answer Level Meanings

```mermaid
graph LR
    subgraph "Level 3 - Individual Contributor"
        L3[You do it yourself]
        L3C[Darkest Color]
    end
    
    subgraph "Level 2 - Leading Team"
        L2[Dedicated team member/s]
        L2C[Medium Color]
    end
    
    subgraph "Level 1 - External Resources"
        L1[External resources]
        L1C[Lightest Color]
    end
    
    subgraph "Level 0 - No Oversight"
        L0[Don't oversee this area]
        L0C[No Color/Empty]
    end
    
    L3 --> L3C
    L2 --> L2C
    L1 --> L1C
    L0 --> L0C
```

---

## Route Structure

```mermaid
graph TB
    Root["/"] --> Redirect["Navigate to /assess"]
    
    subgraph "AppLayout"
        Assess["/assess"]
        Chart["/chart"]
        Settings["/settings"]
    end
    
    Redirect --> Assess
    
    Assess --> AssessComponent[AssessView + Questionnaire]
    Chart --> ChartComponent[ChartView + DaisyChart]
    Settings --> SettingsComponent[SettingsView]
    
    subgraph "Desktop Layout"
        DesktopAssess[AssessView]
        DesktopChart[ChartView - Right Pane]
        DesktopSettings[SettingsView - Inline]
        
        DesktopAssess --> DesktopSettings
    end
```

---

## Responsive Layout Architecture

```mermaid
graph TB
    subgraph "Mobile/Tablet (< 1024px)"
        MobileHeader[Header - PM Daisy]
        MobileContent[Single Content Area]
        MobileNav[Bottom Tab Navigation]
        
        MobileHeader --> MobileContent
        MobileContent --> MobileNav
        
        MobileContent --> |"/assess"| MobileAssess[Questionnaire Only]
        MobileContent --> |"/chart"| MobileChart[Chart + Export]
        MobileContent --> |"/settings"| MobileSettings[Settings Only]
    end
    
    subgraph "Desktop (≥ 1024px)"
        DesktopHeader[Header - PM Daisy]
        DesktopMain[Main Content Area]
        DesktopSide[Fixed Right Sidebar]
        
        DesktopHeader --> DesktopMain
        DesktopHeader --> DesktopSide
        
        DesktopMain --> DesktopAssess2[Questionnaire + Inline Settings]
        DesktopSide --> DesktopChart2[Always Visible Chart]
    end
```

---

## Test Coverage Structure

```mermaid
graph TB
    subgraph "Test Files"
        DataTest[data.test.ts]
        ContextTest[context.test.tsx]
        QuestionnaireTest[Questionnaire.test.tsx]
        DaisyChartTest[DaisyChart.test.tsx]
        ChartViewTest[ChartView.test.tsx]
        SettingsViewTest[SettingsView.test.tsx]
        AssessViewTest[AssessView.test.tsx]
        LayoutTest[Layout.test.tsx]
        IntegrationTest[integration.test.tsx]
    end
    
    subgraph "Test Types"
        Unit[Unit Tests]
        Component[Component Tests]
        Integration[Integration Tests]
    end
    
    DataTest --> Unit
    ContextTest --> Unit
    
    QuestionnaireTest --> Component
    DaisyChartTest --> Component
    ChartViewTest --> Component
    SettingsViewTest --> Component
    AssessViewTest --> Component
    LayoutTest --> Component
    
    IntegrationTest --> Integration
```

---

## Design V2 Changes (2026-03-06)

### Updated Component Architecture

```mermaid
graph TB
    subgraph "App Entry"
        Main[main.tsx]
        App[App.tsx]
    end
    
    subgraph "Providers"
        AppProvider[AppProvider]
        BrowserRouter[BrowserRouter]
    end
    
    subgraph "Layout"
        AppLayout[AppLayout]
        Header[Header]
        BottomNav[Bottom Navigation]
        Outlet[Route Outlet]
    end
    
    subgraph "Views"
        AssessView[AssessView]
        ChartView[ChartView]
        SettingsView[SettingsView]
    end
    
    subgraph "Components - V2"
        Questionnaire[Questionnaire<br/>★ Swipeable Carousel]
        DaisyChart[DaisyChart<br/>★ 800×800 + Title]
        ProgressBar[Progress Bar]
        StepIndicator[Step Indicator Dots]
        EditableTitle[★ Inline Editable Title]
        ColorPicker[Color Palette Picker]
        PresetButtons[Preset Buttons]
    end
    
    Main --> App
    App --> AppProvider
    AppProvider --> BrowserRouter
    BrowserRouter --> AppLayout
    
    AppLayout --> Header
    AppLayout --> Outlet
    AppLayout --> BottomNav
    
    Outlet --> AssessView
    Outlet --> ChartView
    Outlet --> SettingsView
    
    AssessView --> ProgressBar
    AssessView --> Questionnaire
    Questionnaire --> StepIndicator
    
    AssessView --> EditableTitle
    ChartView --> EditableTitle
    ChartView --> DaisyChart
    
    SettingsView --> ColorPicker
    SettingsView --> PresetButtons
```

### Updated State Management Flow

```mermaid
graph LR
    subgraph "AppContext State - V2"
        Answers[answers: Record<number, number[]>]
        ColorIndex[activeColorIndex: number]
        Colors[activeColors: {1,2,3: string}]
        Progress[progress: number]
        ChartTitle[★ chartTitle: string]
    end
    
    subgraph "Actions"
        HandleUpdate[handleUpdate]
        SetColorIndex[setActiveColorIndex]
        SetTitle[★ setChartTitle]
        ApplyPreset[applyPreset]
        ApplyBalanced[applyBalancedPreset]
        HandleClear[handleClear]
    end
    
    subgraph "Consumers"
        Q[Questionnaire]
        DC[DaisyChart]
        AV[AssessView]
        CV[ChartView]
        SV[SettingsView]
    end
    
    HandleUpdate --> Answers
    SetColorIndex --> ColorIndex
    SetColorIndex --> Colors
    SetTitle --> ChartTitle
    ApplyPreset --> Answers
    ApplyBalanced --> Answers
    HandleClear --> Answers
    
    Answers --> Progress
    Answers --> Q
    Answers --> DC
    Colors --> DC
    Colors --> Q
    Colors --> AV
    Progress --> AV
    ColorIndex --> SV
    ChartTitle --> DC
    ChartTitle --> AV
    ChartTitle --> CV
```

### V2 Assessment Flow - Carousel Navigation

```mermaid
sequenceDiagram
    participant U as User
    participant AV as AssessView
    participant Q as Questionnaire Carousel
    participant SI as Step Indicator
    participant Ctx as AppContext
    participant DC as DaisyChart
    
    U->>AV: Opens /assess
    AV->>Q: Renders carousel (card 1 visible)
    Q->>SI: Shows step dots (1 active)
    Q->>Ctx: Reads current answers
    
    loop For each workstream
        U->>Q: Swipes left or clicks Next
        Q->>Q: AnimatePresence exits old card
        Q->>Q: AnimatePresence enters new card
        Q->>SI: Updates active dot
        
        U->>Q: Selects answer (multi-select)
        Q->>Ctx: handleUpdate(workstreamId, levels)
        Ctx->>Ctx: Updates answers state
        Ctx->>Ctx: Recalculates progress
        Ctx-->>AV: Progress updated
        Ctx-->>DC: Answers updated
        DC->>DC: Re-renders chart
    end
    
    Note over U,DC: User can click dots to jump
    U->>SI: Clicks dot 5
    Q->>Q: Animates to workstream 5
```

### V2 Title Editing Flow

```mermaid
sequenceDiagram
    participant U as User
    participant CV as ChartView/AssessView
    participant BTN as EditableTitle Button
    participant INPUT as Text Input
    participant Ctx as AppContext
    participant DC as DaisyChart SVG
    
    Note over CV: Title shows as button with edit icon
    U->>BTN: Clicks "My PM Daisy"
    BTN->>INPUT: Transforms to input field
    INPUT->>INPUT: Auto-focuses
    
    U->>INPUT: Types "My Role 2024"
    
    alt Press Enter
        U->>INPUT: Presses Enter
        INPUT->>Ctx: setChartTitle("My Role 2024")
    else Click Outside
        U->>CV: Clicks elsewhere
        INPUT->>Ctx: setChartTitle("My Role 2024")
    end
    
    Ctx->>CV: State updated
    CV->>BTN: Shows as button again
    Ctx-->>DC: Title updated
    DC->>DC: Re-renders with new title
```

### V2 Chart Export Flow

```mermaid
sequenceDiagram
    participant U as User
    participant CV as ChartView
    participant Ctx as AppContext
    participant SVG as DaisyChart SVG
    participant Canvas as Canvas API
    participant Browser as Browser
    
    U->>CV: Clicks "Save Chart"
    CV->>Ctx: Gets chartTitle
    CV->>SVG: Gets SVG element by ID
    CV->>Canvas: Creates canvas (800×800 × 3 scale)
    CV->>SVG: Serializes SVG to XML string
    
    Note over Canvas: SVG includes embedded title
    Canvas->>Canvas: Creates blob from SVG
    Canvas->>Canvas: Creates Image from blob
    Canvas->>Canvas: Draws image to canvas (white bg)
    Canvas->>CV: Converts to PNG data URL
    CV->>Browser: Creates download link
    Browser->>U: Downloads {chartTitle}.png
```

---

*Last Updated: 2026-03-06*
