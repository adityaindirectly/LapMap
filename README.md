# College Laptop Finder 🎓💻

A modern web application that helps college students find their perfect laptop through an interactive quiz-based recommendation system.

Built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Shadcn UI**, and **Framer Motion**.

## Features

- **Smart Quiz** — 15 questions covering course, budget, preferences, and lifestyle
- **Weighted Scoring Algorithm** — Balances 15+ factors to find the best match
- **30+ Laptops** — Comprehensive dataset across ultrabooks, performance, premium, and budget categories
- **Results Page** — Match percentage, key specs, pros/cons, and expandable details
- **Compare Mode** — Side-by-side comparison of up to 3 laptops across 13 specifications
- **Student Advice** — Contextual tips about gaming laptops, refresh rates, MacBooks, and engineering priorities
- **Dark Mode** — System-aware theme switching
- **Progress Saving** — Quiz progress persisted to localStorage via Zustand
- **Share Results** — Native share API with clipboard fallback
- **Mobile-First** — Fully responsive design
- **Animations** — Smooth page transitions and micro-interactions with Framer Motion

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Shadcn UI | Accessible component primitives |
| Framer Motion | Animations |
| Zustand | State management |
| Lucide React | Icons |
| next-themes | Dark mode |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles + design tokens
│   ├── layout.tsx         # Root layout with fonts + theme provider
│   └── page.tsx           # Main page with view switching
├── components/
│   ├── ui/                # Shadcn base components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── progress.tsx
│   │   └── separator.tsx
│   ├── hero-section.tsx   # Landing page hero
│   ├── how-it-works.tsx   # Steps explanation
│   ├── why-trust-us.tsx   # Trust signals
│   ├── common-mistakes.tsx# Student pitfalls
│   ├── faq.tsx            # FAQ accordion
│   ├── student-advice.tsx # Smart tips section
│   ├── quiz.tsx           # Multi-step questionnaire
│   ├── results.tsx        # Recommendations + compare view
│   ├── theme-provider.tsx # Dark mode provider
│   └── theme-toggle.tsx   # Dark mode toggle
├── data/
│   └── laptops.ts         # 30+ laptop dataset
├── lib/
│   ├── utils.ts           # Shared utilities
│   └── recommendations.ts # Scoring algorithm
├── store/
│   └── quiz.ts            # Zustand store with persistence
└── types/
    └── index.ts           # TypeScript interfaces
```

## How It Works

1. **Landing Page** — Learn about the tool, read FAQs and tips
2. **Quiz** — Answer 15 questions about your course, budget, preferences
3. **Results** — Get 5 personalized recommendations with match scores
4. **Compare** — Select 2-3 laptops for side-by-side comparison
5. **Share** — Share your results with friends

## Scoring Algorithm

The recommendation engine uses a weighted scoring approach:

- **Budget match** (±40 pts, heavy penalty for mismatch)
- **OS preference** (±30 pts)  
- **Course alignment** (+30 pts for recommended majors)
- **Gaming needs** (+30 pts for strong match)
- **Battery importance** (+35 pts for critical need)
- **Portability/weight** (±20 pts)
- **Programming workload** (+30 pts)
- **Creative work** (+20 pts for GPU/display needs)
- **Priority multiplier** (1.3x for aligned priorities)
- **Lifespan** (+20 pts for 5+ year builds)
- **Hostel stay** (+15 pts for portable + battery)

## Laptop Dataset

30 laptops across 4 categories:

- **Ultrabooks** (8) — MacBook Air, Zenbook, Yoga Slim, Swift Go, etc.
- **Performance** (7) — Vivobook Pro, LOQ, Victus, TUF, Nitro, etc.
- **Premium** (7) — MacBook Pro, XPS, Yoga Pro, Surface Laptop, etc.
- **Budget** (5) — Aspire 5, IdeaPad 3, HP 15s, etc.

## License

MIT
