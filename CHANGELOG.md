# Changelog

## [0.2.0] - 2026-04-03

### Changed
- Complete landing page redesign to white/light SaaS theme
- NutriAdmin/Nutrium quality design standards
- Embedded product UI mockups in Hero section (dashboard browser preview)
- All 4 Feature rows rebuilt with realistic inline UI mockups:
  - AI Meal Plans (meal schedule + macro tracker)
  - Progress Tracking (weight chart + metrics)
  - Smart Scheduling (weekly calendar + WhatsApp reminder)
  - Billing & Invoicing (invoice + revenue tiles)
- Full Testimonials section (3 cards, 5-star reviews)
- Pricing section (3 plans: Starter, Professional, Enterprise)
- CTA section (dark gradient, dual buttons)
- Footer (4-column links + copyright)
- HowItWorks section (4-step process)
- Mobile-responsive layout (inline styles, no Tailwind breakpoints)
- Simplified globals.css (minimal, clean reset)
- Navbar simplified (sticky, fixed height 64px)

### Technical
- Pure inline styles throughout (no Tailwind classes in JSX)
- White background (#fff), green accents (#15803D, #22C55E)
- Dark footer/CTA only (gradient background)
- Inter font, slate text (#475569)
- No dark mode, no animations beyond CSS basics
- Build: TypeScript strict, Next.js 16, Tailwind v4

### Fixed
- Build errors resolved
- All sections rendering cleanly
- HTTP 200 on localhost:3023

## [0.1.0] - Initial Release
- Basic landing page structure
