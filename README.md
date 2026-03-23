# DE HEAD OFFICE

A premium single-page landing page for DE HEAD OFFICE, a unisex salon offering haircuts, styling, grooming, beauty treatments, and personal care services.

> **Note:** This project lives in the `de-head-office` subfolder. Run all commands from within that directory.

## Overview

**Value Proposition:** Where style meets precision — premium grooming for everyone.

**Target Audience:** Everyone — kids, women, and men.

**Primary Conversion Goal:** Book an appointment or walk in.

**Secondary Conversion Goal:** View services and pricing.

## Prerequisites

- Node.js 18.x or later (recommended: 20.x LTS)

## Installation

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

Build for production with static export:

```bash
npm run build
```

This generates a fully static site in the `out/` folder. The `output: 'export'` configuration in `next.config.ts` ensures all pages are pre-rendered as static HTML, CSS, and JavaScript — no server required.

Deploy the contents of the `out/` folder to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## File Structure

```
de-head-office/
├── app/
│   ├── layout.tsx          Root layout with fonts and metadata
│   ├── page.tsx            Landing page composing all sections
│   ├── globals.css         Design system, resets, keyframes
│   └── page.module.css     Page-level styles
├── components/
│   ├── Navbar/             Sticky nav with anchor links and mobile menu
│   ├── Hero/               Hero section with CTA
│   ├── TrustedBy/          Social proof / logos bar
│   ├── Features/           Services highlights
│   ├── HowItWorks/         Three-step process
│   ├── Showcase/           Transformation gallery
│   ├── Testimonials/       Client reviews carousel
│   ├── Stats/              Animated counters
│   ├── Pricing/            Service tiers
│   ├── FAQ/                Accordion
│   ├── CTA/                Final conversion section
│   ├── Footer/             Compact footer
│   ├── ScrollToTop/        Scroll-to-top button
│   ├── WhatsAppButton/     Floating WhatsApp booking
│   └── MobileCtaBar/       Sticky mobile CTA
├── hooks/
│   ├── useScrollReveal.ts  IntersectionObserver for scroll animations
│   ├── useScrollPosition.ts
│   └── useActiveSection.ts
├── public/
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Section Breakdown

1. **Navbar** — Sticky navigation with Home, Services, How It Works, Testimonials, FAQ, Contact, and Book Now CTA. Transparent at top, solid on scroll. Mobile hamburger menu.

2. **Hero** — Headline "Look Sharp. Feel Confident." with salon imagery, primary and secondary CTAs.

3. **Trusted By** — Social proof bar with 5-star rated messaging.

4. **Features** — Six service highlights: Precision Haircuts, Professional Styling, Beard Grooming, Hair Treatments, Makeup & Beauty, Relaxing Environment.

5. **How It Works** — Three steps: Book or Walk In, Visit the Salon, Get Styled.

6. **Showcase** — Transformation gallery with before/after style imagery.

7. **Testimonials** — Four client reviews with carousel navigation.

8. **Stats** — Animated counters: 500+ Clients, 5+ Years, 98% Satisfaction.

9. **Pricing** — Three tiers: Basic Cut, Premium Styling, Full Grooming Package.

10. **FAQ** — Six accordion questions.

11. **CTA** — Final conversion section with Book Now and Describe Your Style.

12. **Footer** — Brand, Privacy, Terms, Contact links, social icons, copyright.

## Credits

- **Fonts:** Sora, Outfit, Inter via [Google Fonts](https://fonts.google.com/)
- **Images:** Placeholder imagery from [Unsplash](https://unsplash.com/)
- **Framework:** [Next.js](https://nextjs.org/)

## Design Notes

- Color palette: Black (#0b0b0b), White (#f5f5f5), Gold (#c9a34e), Gray (#9ca3af)
- Typography: Sora/Outfit for headings, Inter for body
- Responsive breakpoints: 320px, 481px, 769px
