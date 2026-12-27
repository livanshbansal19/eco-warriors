# ECO WARRIORS — A Movement Towards a Greener Planet

A modern, responsive environmental awareness and sustainability web application built with **React**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide React** icons. Ready for direct deployment on **Netlify**.

## Features Included

- **Sticky Responsive Navigation** — Transparent hero state transitioning to frosted solid white on scroll, active section highlighting, mobile drawer, and smooth deep-link scrolling.
- **Full-Width Hero & Impact Pillars** — Layered misty forest visual with subtle floating leaves, primary CTAs, and three focus cards (*Protect Nature*, *Reduce Pollution*, *Build a Sustainable Future*).
- **Impact Statistics (Demo Preview)** — Animated counters clearly labeled as sample/demo figures.
- **About Us** — Mission, Vision, Values, and why environmental protection matters.
- **Environmental Issues (8 Cards + Detail Modal)** — Air Pollution, Water Pollution, Plastic Pollution, Deforestation, Climate Change, Global Warming, Loss of Biodiversity, and Improper Waste Management.
- **Eco-Friendly Tips (24 Tips)** — Random *Eco Tip of the Day*, search bar, and 8 category filters.
- **Interactive Eco Challenges (7 Challenges)** — Progress dashboard, actionable step checklists, streak tracking, eco points, and `localStorage` persistence.
- **Interactive Eco Quiz (16 Questions)** — Instant explanations, progress bar, score tracking, personalized results tier, bonus points, and retake option.
- **Green Heroes (5 Profiles + Story Modal)** — Wangari Maathai, Greta Thunberg, Jadav Payeng, Saalumarada Thimmakka, and Jane Goodall.
- **Eco Gallery & Lightbox** — Category filters, lazy-loaded local CC-licensed photography, and keyboard-accessible lightbox (`Esc`, `←`, `→`).
- **Carbon Footprint Calculator** — Estimates annual CO₂e from transport, electricity, flights, and diet using documented EPA / Our World in Data average factors, with clear educational disclaimer.
- **Gamified Leaderboard & Badges** — Demonstration profiles merged live with your local profile and 6 unlockable achievement badges.
- **Did You Know? Facts** — Verified, sourced environmental facts from FAO, UNEP, WWF, NOAA, IEA, IPBES, and EPA.
- **Join the Movement, Contact & Newsletter Forms** — Full validation and local demo storage notice.
- **Accessibility & Motion** — Semantic HTML, keyboard-dismissible modals, and `prefers-reduced-motion` support.

## Local Development

> Requires **Node.js 18+** (Node 20 LTS recommended) and `npm`.

```bash
npm install
npm run dev
```

Build for production (`dist/`):

```bash
npm run build
npm run preview
```

## Netlify Deployment

This repository includes both [`netlify.toml`](./netlify.toml) and [`public/_redirects`](./public/_redirects) configured for SPA routing:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `20` (set in `netlify.toml`)
- **SPA Redirect:** `/* -> /index.html (200)` so nested routes such as `/quiz` or `/challenges` work on refresh.

## Demo Data & Optional Backend Integration

- Impact statistics, sample leaderboard entries, and form submissions (Join, Contact, Newsletter) operate in **local browser demo mode** using `localStorage`.
- To collect real submissions or sync leaderboard scores across devices, connect **Netlify Forms**, **Supabase**, or **Firebase** before public launch.
- Photography attributions are stored in [`public/images/credits.json`](./public/images/credits.json) and viewable in the footer's **Image Credits** modal.
