# Changelog

## [0.2.0] — 2026-04-03

### Changed — World-class landing page redesign

Complete rewrite of all 10 landing page section components to production-grade SaaS quality.

**Design system:**
- White (#FFFFFF) base, #F8FAFC alternating section backgrounds
- Brand green #15803D / #22C55E throughout
- Inter font, bold headlines (700–800 weight), slate body text (#475569)
- Subtle card shadows: `0 4px 24px rgba(0,0,0,0.08)`, border `1px solid #E2E8F0`
- No glassmorphism, no gradient text, no mesh backgrounds

**Hero:**
- Two-column layout: copy left, realistic browser-window dashboard card right
- Dashboard shows: Good morning Dr. Roberts, quick stats (Active Clients / Plans Due / Appointments), Recent Clients list with status badges, This Week mini calendar with green booked slots
- Removed floating badges that overlapped hero text

**Features:**
- 4 alternating rows (text left/UI right then flipped) on white / #F8FAFC backgrounds
- AI Meal Plans: day-tab selector (Mon–Sun), meal rows with emoji + name + kcal, macro progress bars
- Progress Tracking: descending bar chart (weight loss), 3 metric tiles, macro progress bars
- Smart Scheduling: Mon–Fri calendar grid, appointment list, WhatsApp reminder notification
- Billing: invoice with line items, paid badge, 3 revenue metric tiles

**Other sections:**
- Navbar: white, logo left, links center, Login + green Start Free Trial right, hamburger mobile
- LogoBar: trust bar with muted grey partner logos
- HowItWorks: 4-step horizontal cards with connector lines
- Testimonials: 3-column grid, white cards with star ratings
- Pricing: 3-column, Professional plan highlighted with green ring + popular badge
- CTASection: dark navy/green gradient, two CTAs
- Footer: dark (#0F172A), 4-column link groups

**Technical:**
- Zero TypeScript errors
- Zero console.log usage
- Build: Next.js 16.2.2 + Turbopack, all routes static
- Server: PM2 (port 3020, socat bridges 3023→3020)
- PM2 args corrected from 3023 → 3020 (socat was already bridging)

---

## [0.1.0] — 2026-04-03

Initial full Next.js 14 build with Tailwind v4 CSS-first configuration.
