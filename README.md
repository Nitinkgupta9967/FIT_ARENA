<p align="center">
  <img src="public/icon.svg" alt="FitRival Logo" width="60" height="60" />
</p>

<h1 align="center">FitRival — Compete. Sweat. Win.</h1>

<p align="center">
  A competitive fitness platform where real physical activity meets real rewards.<br/>
  Join challenges, track verified workouts via wearables, and win prize pools.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-FF0055?logo=framer" alt="Framer Motion" />
</p>

---

## ✨ Features

- **🏆 Live Fitness Challenges** — Browse and join real-time fitness competitions with entry fees and prize pools
- **📱 Wearable Integration** — Sync Google Fit, Apple Health, and Strava for verified activity tracking
- **💰 FitCoins Economy** — Earn and spend in-app currency; withdraw winnings to your bank
- **🛡️ Anti-Cheat System** — Advanced algorithms detect GPS spoofing, speed anomalies, and device manipulation
- **📊 Real-time Leaderboards** — Track your rank and progress live during challenges
- **🎯 Multiple Challenge Types** — Walking, running, cycling, steps — solo or team-based
- **🔒 KYC & Secure Payments** — PAN-based verification with UPI/bank withdrawals

## 🖥️ Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, how-it-works, live challenges, FAQ |
| Auth | `/auth` | Login & signup flow |
| Home | `/home` | Dashboard after login |
| Challenges | `/challenges` | Browse all challenges |
| Challenge Detail | `/challenge` | Individual challenge view |
| Create Challenge | `/create` | Create public/private challenges |
| Leaderboard | `/leaderboard` | Global rankings |
| Profile | `/profile` | User profile & stats |
| Coins | `/coins` | FitCoins wallet & transactions |
| Activity | `/activity` | Activity history & tracking |
| Settings | `/settings` | Account settings |
| Notifications | `/notifications` | Alerts & updates |
| How It Works | `/how-it-works` | Platform guide |
| Help | `/help` | Help center |
| Privacy | `/privacy` | Privacy policy |
| Terms | `/terms` | Terms of service |
| Contact | `/contact` | Contact form |

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | [TypeScript 5.7](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| UI Components | [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| Animations | [Framer Motion 11](https://www.framer.com/motion/) |
| Charts | [Recharts 2](https://recharts.org/) |
| State Management | [Zustand 5](https://zustand.docs.pmnd.rs/) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Analytics | [Vercel Analytics](https://vercel.com/analytics) |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

```bash
# Clone the repository
git clone https://github.com/Nitinkgupta9967/FIT_ARENA.git
cd FIT_ARENA

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
FIT_ARENA/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Landing page
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Global styles
│   ├── auth/               # Authentication
│   ├── home/               # Dashboard
│   ├── challenges/         # Challenge browser
│   ├── challenge/          # Challenge detail
│   ├── create/             # Challenge creation
│   ├── leaderboard/        # Rankings
│   ├── profile/            # User profile
│   ├── coins/              # Wallet
│   ├── activity/           # Activity tracking
│   ├── settings/           # Settings
│   ├── notifications/      # Notifications
│   └── ...                 # Other pages
├── components/
│   ├── ui/                 # shadcn/ui base components
│   └── shared/             # App-specific shared components
│       ├── challenge-card.tsx
│       ├── countdown-timer.tsx
│       ├── navigation.tsx
│       ├── leaderboard-row.tsx
│       └── kyc-badge.tsx
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities, mock data, stores
├── styles/                 # Additional stylesheets
└── public/                 # Static assets & icons
```

## 🎨 Design System

- **Background**: `#0D0D0D` (near-black)
- **Surface**: `#1A1A1A`, `#242424`
- **Border**: `#2E2E2E`
- **Primary Accent**: `#00E87A` (electric green)
- **Secondary**: `#4DA6FF` (blue), `#FFD700` (gold)
- **Text**: `#FFFFFF`, `#A0A0A0`, `#6B6B6B`
- **Typography**: Geist Sans & Geist Mono

## 🌐 Deployment

This project is optimized for [Vercel](https://vercel.com). See the deployment guide below or click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Nitinkgupta9967/FIT_ARENA)

## 📄 License

This project is proprietary. All rights reserved.

---

<p align="center">
  Built with ❤️ by <strong>FitRival Technologies</strong>
</p>
