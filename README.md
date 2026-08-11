# PATCH — Designed to simplify

Marketing site for **PATCH**, a modular desk switchboard concept. Built with Next.js, Tailwind CSS, and GSAP/Lenis for scroll-driven motion.

## What's inside

- **Next.js 16** (App Router, Turbopack) — [src/app](src/app)
- **Tailwind CSS 4** for styling — design tokens live in [src/app/globals.css](src/app/globals.css)
- **GSAP + ScrollTrigger** for scroll-linked animation, **Lenis** for smooth scrolling — [src/components/SmoothScroll.tsx](src/components/SmoothScroll.tsx)
- Each page section is its own component in [src/components](src/components) (Hero, feature sections, the scroll-scrubbed assembly video, specs, etc.)
- Product photos and video live in [public/media](public/media)

## Running it locally

You need [Node.js](https://nodejs.org) installed (v20 or newer). Then, in this folder:

```bash
npm install   # only needed once, or after pulling new dependency changes
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page hot-reloads as you edit files in `src/`.

## Other commands

```bash
npm run build   # production build — also catches type errors, run this before deploying
npm run start   # serve the production build locally (run `build` first)
npm run lint    # check code style
```

## Deploying

See the deployment steps the assistant walked through in chat — the short version is: push this folder to GitHub, then import it on [vercel.com](https://vercel.com) (made by the creators of Next.js, zero configuration needed).

## Project structure

```
src/
  app/
    layout.tsx      — root HTML shell, fonts, global providers
    page.tsx         — assembles all sections in order
    globals.css       — design tokens (colors, type, light-theme override)
  components/
    Nav.tsx, Hero.tsx, FeatureStrip.tsx, WhyPatch.tsx,
    TactileFeature.tsx, RoutingFeature.tsx, AssemblyScroll.tsx,
    ModularFeature.tsx, HowItWorks.tsx, DisplayFeature.tsx,
    MasterSwitchFeature.tsx, Specs.tsx, Finishes.tsx, Buy.tsx, Footer.tsx
    CustomCursor.tsx, SmoothScroll.tsx, useReveal.ts  — shared behavior
public/
  media/             — product photos, hero video, assembly video
```
