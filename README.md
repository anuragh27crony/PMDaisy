# PM Daisy 🌼

> A Product Manager Assessment Tool that helps you visualize your role across 10 dimensions of product management.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38bdf8.svg)
![Vite](https://img.shields.io/badge/Vite-6.3-646cff.svg)
![Tests](https://img.shields.io/badge/tests-94%20passing-brightgreen.svg)

---

## 🌸 About PM Daisy Framework

**PM Daisy** is a visual framework created to help Product Managers understand and communicate the breadth of their roles. The "Daisy" visualization shows involvement across 10 key workstreams, creating a flower-like pattern that represents a PM's unique profile.

### Original Creator & Attribution

<table>
<tr>
<td>

**Julia Nechaieva** is the original creator of the PM Daisy framework.

Julia has been in Product Development and Management for **12 years**, with **9 years as a People Manager**. She has launched and grown large-scale B2B2C products across diverse industries including:

- 🎤 Voice AI
- 💳 Fintech
- 🎬 Entertainment
- 🎫 Event Ticketing
- 🔍 Online Search
- 🎮 Online Gaming

Julia believes in achieving success by **aligning individuals' values with business KPIs** and has consistently built high-performing, engaged teams.

**Education:** MBA from UC Berkeley Haas School of Business

**Current Role:** PM Lead for Creation Tools at YouTube Live

</td>
</tr>
</table>

> *This web application is a digital implementation of Julia Nechaieva's PM Daisy framework, built with her methodology in mind. All credit for the original framework concept and the 10 workstream model goes to Julia Nechaieva.*

---

## 🎯 The 10 Workstreams

The PM Daisy framework evaluates your role across these 10 dimensions:

| # | Workstream | Examples |
|---|------------|----------|
| 1 | **Customer Research** | Focus groups, interviews, UX studies, surveys, industry reports |
| 2 | **Product Artifacts** | PRDs, user stories, product vision/strategy/roadmap |
| 3 | **Engineering** | Architecture design, coding prototypes, production code |
| 4 | **User Experience & Design** | User flows, wireframes, prototypes, mocks, designs |
| 5 | **Data Analysis** | Growth models, log analysis, metrics, performance KPIs |
| 6 | **Project/Program Management** | Task tracking, timelines, processes, resource estimation |
| 7 | **Marketing** | Brand strategy, go-to-market, creative briefing, campaigns |
| 8 | **Partnerships & Sales** | Business development, CRM management |
| 9 | **Business & Finance** | Financial performance, pricing, P&L responsibility |
| 10 | **People Ops** | Managing direct reports, recruiting, developing talent |

### Involvement Levels

For each workstream, you indicate your level of involvement:

| Level | Description | Visualization |
|-------|-------------|---------------|
| **Level 3** | You do it yourself (Individual Contributor) | Inner ring (darkest) |
| **Level 2** | You have a dedicated team | Middle ring |
| **Level 1** | You use external resources | Outer ring (lightest) |
| **Level 0** | You don't oversee this area | Empty |

---

## ✨ Features

- 📝 **Interactive Questionnaire** — Answer questions about your involvement in each workstream
- 🌼 **Daisy Chart Visualization** — Beautiful SVG radial chart showing your PM profile
- 🎨 **7 Color Themes** — Berry, Rose, Peach, Sunshine, Mint, Ocean, Lavender
- 📊 **Preset Profiles** — Try "Startup Founder", "Balanced PM", or "Task Manager"
- 💾 **Export Charts** — Download your Daisy as PNG or JPEG with custom title
- 📱 **Responsive Design** — Works beautifully on mobile, tablet, and desktop
- ⚡ **Auto-Navigation** — Automatically navigates to chart view when assessment is complete

---

## 🚀 Installation

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher (comes with Node.js)

### Quick Start

#### On Windows (PowerShell)

```powershell
# Clone the repository
git clone https://github.com/yourusername/PMDaisy.git
cd PMDaisy

# Install dependencies
npm install

# Start development server
npm run dev
```

#### On macOS (Terminal)

```bash
# Clone the repository
git clone https://github.com/yourusername/PMDaisy.git
cd PMDaisy

# Install dependencies
npm install

# Start development server
npm run dev
```

#### On Linux (Terminal)

```bash
# Clone the repository
git clone https://github.com/yourusername/PMDaisy.git
cd PMDaisy

# Install dependencies
npm install

# Start development server
npm run dev
```

After running `npm run dev`, open **http://localhost:5173** in your browser.

---

## 📦 Installing Node.js (First Time Setup)

If you don't have Node.js installed, follow these instructions:

### Windows

1. Download the installer from [nodejs.org](https://nodejs.org/)
2. Run the installer and follow the prompts
3. Restart your terminal/PowerShell
4. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

### macOS

**Option 1: Official Installer**
1. Download from [nodejs.org](https://nodejs.org/)
2. Run the `.pkg` installer

**Option 2: Using Homebrew (Recommended)**
```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verify installation
node --version
npm --version
```

### Linux (Ubuntu/Debian)

```bash
# Update package index
sudo apt update

# Install Node.js and npm
sudo apt install nodejs npm

# Or use NodeSource for latest version
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

### Linux (Fedora/RHEL)

```bash
# Install Node.js
sudo dnf install nodejs npm

# Verify installation
node --version
npm --version
```

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Type check with TypeScript |

---

## 🏗️ Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | React | 18.3.1 |
| **Language** | TypeScript | 5.7 |
| **Build Tool** | Vite | 6.3 |
| **Styling** | Tailwind CSS | 4.1 |
| **UI Components** | Radix UI | Latest |
| **Routing** | React Router | 7.x |
| **Animation** | Framer Motion | 12.x |
| **Testing** | Vitest + React Testing Library | 3.x |

---

## 📁 Project Structure

```
PMDaisy/
├── src/
│   ├── app/
│   │   ├── components/          # UI components
│   │   │   ├── DaisyChart.tsx   # SVG radial visualization
│   │   │   ├── Layout.tsx       # App shell with navigation
│   │   │   ├── Questionnaire.tsx # Assessment questions
│   │   │   └── ui/              # Base UI components
│   │   ├── views/               # Page components
│   │   │   ├── AssessView.tsx   # Assessment page
│   │   │   ├── ChartView.tsx    # Chart display & export
│   │   │   └── SettingsView.tsx # Theme & presets
│   │   ├── context.tsx          # Global state (React Context)
│   │   ├── data.ts              # Static data (workstreams, answers)
│   │   └── routes.tsx           # Route configuration
│   ├── styles/                  # CSS files
│   └── test/                    # Test utilities
├── public/                      # Static assets
├── index.html                   # HTML entry point
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite config
├── vitest.config.ts             # Test config
├── ARCHITECTURE_DECISIONS.md    # Technical decisions log
└── DIAGRAMS.md                  # Architecture diagrams
```

---

## 🧪 Testing

The project includes comprehensive test coverage with **94 tests**:

```bash
# Run all tests
npm run test:run

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode (development)
npm run test
```

### Test Coverage Areas

- ✅ Data utilities and static data validation
- ✅ Context/state management
- ✅ All UI components
- ✅ User flow integration tests

---

## 🎨 Color Themes

| Theme | Preview |
|-------|---------|
| **Berry** | 🟣 Purple gradient |
| **Rose** | 🌹 Pink gradient |
| **Peach** | 🍑 Orange gradient |
| **Sunshine** | ☀️ Yellow gradient |
| **Mint** | 🌿 Green gradient |
| **Ocean** | 🌊 Blue gradient |
| **Lavender** | 💜 Violet gradient |

---

## 📸 Exporting Your Daisy

1. Complete the assessment questionnaire
2. Navigate to the Chart view
3. (Optional) Enter a custom title for your chart
4. Click "Save as PNG" or "Save as JPEG"
5. Your personalized Daisy chart will download with:
   - Your custom title (if provided)
   - Full chart with all workstream labels
   - Color-coded legend

---

## 📚 Documentation

- [Architecture Decisions](./ARCHITECTURE_DECISIONS.md) — Technical decisions and rationale
- [Diagrams](./DIAGRAMS.md) — Architecture and sequence diagrams (Mermaid)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Julia Nechaieva** — Creator of the PM Daisy framework
- [Radix UI](https://www.radix-ui.com/) — Accessible UI primitives
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Vite](https://vitejs.dev/) — Next generation frontend tooling
- [Lucide](https://lucide.dev/) — Beautiful & consistent icons

---

<p align="center">
  Made with 🌼 using the PM Daisy Framework by Julia Nechaieva
</p>
