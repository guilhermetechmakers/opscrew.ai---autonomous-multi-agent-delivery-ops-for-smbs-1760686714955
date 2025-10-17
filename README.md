# OpsCrew.ai - Autonomous Multi-Agent Delivery Operations Platform

OpsCrew.ai is an autonomous multi-agent operations platform that automates intake, proposal generation, project spin-up, delivery orchestration, launch, handover, and lightweight support for SMB technical service businesses.

## Features

### 🤖 AI Agents
- **AI Intake Agent**: Conversational lead qualification with structured data extraction
- **Project Spin-Up Agent**: Automated repository creation, CI/CD setup, environment provisioning
- **PM Agent**: Sprint planning, task management, capacity planning
- **Comms Agent**: Meeting ingestion, transcript analysis, action item extraction
- **Research & Copilot**: Spec drafting, user story generation, test plan creation
- **Launch Agent**: QA checklists, deployment orchestration, release notes
- **Handover Agent**: Document assembly, knowledge base management
- **Support Agent**: Ticket triage, SLA management, AI-powered first response

### 🎨 Modern UI/UX
- Dark theme optimized for developer workflows
- Responsive design with mobile-first approach
- Smooth animations and micro-interactions
- Accessible components with proper focus management
- Modern card-based layouts with subtle shadows

### 🛠️ Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS v3 + Shadcn UI
- **Routing**: React Router v6
- **State Management**: TanStack React Query
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Charts**: Recharts
- **Notifications**: Sonner

## Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd opscrew.ai
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (Sidebar, TopBar, Dashboard)
│   ├── landing/         # Landing page components
│   └── ui/              # Reusable UI components
├── pages/               # Page components
├── lib/                 # Utilities and API layer
├── types/               # TypeScript type definitions
├── hooks/               # Custom React hooks
└── index.css            # Global styles and design system
```

## Design System

The project follows the OpsCrew.ai design system with:

- **Colors**: Dark theme with primary blue (#3B82F6), success green, warning orange, etc.
- **Typography**: Inter for UI, JetBrains Mono for code/data
- **Spacing**: Consistent 8px grid system
- **Components**: Shadcn UI components with custom styling
- **Animations**: Tailwind CSS animations with custom keyframes

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Follow the existing code style and patterns
2. Use TypeScript for all new code
3. Follow the component structure in `src/components/`
4. Update types in `src/types/` when adding new features
5. Test your changes with `npm run build`

## License

This project is proprietary software. All rights reserved.