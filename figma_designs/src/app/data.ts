export const workstreams = [
  {
    id: 1,
    title: "Customer Research",
    shortTitle: "RESEARCH",
    description: "e.g. running focus groups, interviews, UX studies, surveys, industry reports"
  },
  {
    id: 2,
    title: "Product Artifacts",
    shortTitle: "PM ARTIFACTS",
    description: "e.g. writing and managing PRDs, user stories, product vision/strategy/roadmap"
  },
  {
    id: 3,
    title: "Engineering",
    shortTitle: "ENG",
    description: "e.g. designing architecture, coding prototypes, submitting production code"
  },
  {
    id: 4,
    title: "User Experience & Design",
    shortTitle: "UX",
    description: "e.g. creating user flows, wireframes, prototypes, mocks, designs, graphics"
  },
  {
    id: 5,
    title: "Data Analysis",
    shortTitle: "DATA ANALYTICS",
    description: "e.g. building growth models, analyzing logs, metrics, performance KPIs"
  },
  {
    id: 6,
    title: "Project/Program Mgmt",
    shortTitle: "PROGRAM MGMT",
    description: "e.g. tracking tasks and timelines, setting processes, estimating resources"
  },
  {
    id: 7,
    title: "Marketing",
    shortTitle: "MARKETING",
    description: "e.g. doing brand or go-to-market strategy, creative briefing, managing campaigns"
  },
  {
    id: 8,
    title: "Partnerships & Sales",
    shortTitle: "PARTNERSHIPS",
    description: "e.g. business development, CRM"
  },
  {
    id: 9,
    title: "Business & Finance",
    shortTitle: "BUSINESS",
    description: "e.g. responsible for financial performance, pricing, P&L"
  },
  {
    id: 10,
    title: "People Ops",
    shortTitle: "PEOPLE OPS",
    description: "e.g. managing direct reports, recruiting, developing, promoting, and maybe even firing people"
  }
];

export const answers = [
  {
    id: 1,
    text: "I do it myself",
    level: 3, // Darkest
    label: "Individual Contributor"
  },
  {
    id: 2,
    text: "I have a team or team member(s) dedicated to the product",
    level: 2, // Middle
    label: "Leading Dedicated Team"
  },
  {
    id: 3,
    text: "I use resources external to the product team (inside or outside the company)",
    level: 1, // Lightest
    label: "Using External Resources"
  },
  {
    id: 4,
    text: "I don't oversee this area",
    level: 0, // None
    label: "No Oversight"
  }
];

export const presets = [
  {
    name: "One-Person Startup (Extreme)",
    description: "You do almost everything yourself.",
    data: {
      1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 3, 7: 3, 8: 3, 9: 3, 10: 3
    }
  },
  {
    name: "Balanced and Wide",
    description: "Oversees many areas, leads dedicated XFN teams, has external resources, does hands-on work in several areas.",
    data: {
      1: 2, 2: 3, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 1, 9: 1, 10: 1
    }
  },
  {
    name: "Task Manager (Extreme)",
    description: "Relying entirely on external resources.",
    data: {
      1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1
    }
  }
];

export const colorPalettes = [
  { name: 'Berry', colors: { 3: '#9D4E8F', 2: '#C678B8', 1: '#EAB8E4' } },
  { name: 'Rose', colors: { 3: '#FB7185', 2: '#FDA4AF', 1: '#FECDD3' } },
  { name: 'Peach', colors: { 3: '#F48C6B', 2: '#F9A88C', 1: '#FCC7B6' } },
  { name: 'Sunshine', colors: { 3: '#EAB308', 2: '#FDE047', 1: '#FEF08A' } },
  { name: 'Mint', colors: { 3: '#4ADE80', 2: '#86EFAC', 1: '#BBF7D0' } },
  { name: 'Ocean', colors: { 3: '#38BDF8', 2: '#7DD3FC', 1: '#BAE6FD' } },
  { name: 'Lavender', colors: { 3: '#A78BFA', 2: '#C4B5FD', 1: '#DDD6FE' } },
];
