# Mehens Technologies Limited — Official Website

A production-ready, single-page marketing website built with React + Vite for **Mehens Technologies Limited**, a technology & media company based in Abuja, Nigeria.

![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-Private-05173d?style=flat-square)
![Status](https://img.shields.io/badge/Status-Production--Ready-29c4f8?style=flat-square)

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Sections](#sections)
- [Brand Guidelines](#brand-guidelines)
- [Customization](#customization)
- [Deployment](#deployment)

---

## Overview

This repository contains the source code for the official corporate website of **Mehens Technologies Limited** — an innovative IT and media company incorporated in Nigeria (CAC, November 2025). The site is a single-page application (SPA) with smooth scroll-based navigation, animated sections, and a fully responsive layout optimized for all screen sizes.

**Live site:** [www.mehenstechnology.com](https://www.mehenstechnology.com)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 18 |
| Build Tool | Vite 5 |
| Routing | React Router DOM v6 |
| Icons | Lucide React |
| Styling | Vanilla CSS (per-component) |
| Fonts | Poppins, StretchPro |

No UI framework or CSS preprocessor is used — styles are co-located with each component for straightforward maintenance.

---

## Getting Started

### Prerequisites

- **Node.js 18+** — [nodejs.org](https://nodejs.org)
- **npm** (bundled with Node) or **yarn**

### Installation

```bash
# Clone or extract the project
cd mehens-website

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The dev server supports hot module replacement (HMR).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server at `localhost:5173` |
| `npm run build` | Build optimized production bundle to `/dist` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```
mehens-website/
├── public/
│   └── favicon.svg              # Brand icon / favicon
├── src/
│   ├── components/              # Shared UI components
│   │   ├── Navbar.jsx / .css    # Fixed top navigation bar
│   │   ├── Footer.jsx / .css    # Site footer with links & socials
│   │   ├── Loader.jsx / .css    # Splash/loading screen (2.2s)
│   │   └── ScrollToTop.jsx / .css  # Floating scroll-to-top button
│   ├── sections/                # Full-width page sections (rendered in order)
│   │   ├── Hero.jsx / .css      # Animated hero with particle canvas
│   │   ├── About.jsx / .css     # Company story, mission & vision
│   │   ├── Services.jsx / .css  # 6 service cards with expandable details
│   │   ├── WhyUs.jsx / .css     # Differentiators + CTA
│   │   ├── Portfolio.jsx / .css # Filterable project grid
│   │   ├── Team.jsx / .css      # Team member profile cards
│   │   ├── Testimonials.jsx / .css  # Auto-rotating testimonial slider
│   │   └── Contact.jsx / .css   # Contact form + info cards
│   ├── App.jsx                  # Root component — composes all sections
│   ├── App.css                  # Global layout styles
│   ├── main.jsx                 # React entry point
│   └── index.css                # CSS reset & global variables
├── index.html                   # HTML shell
├── vite.config.js               # Vite configuration
└── package.json
```

---

## Sections

The page renders the following sections top-to-bottom:

1. **Hero** — Full-viewport animated hero with a particle canvas background, headline stats, and floating service cards.
2. **About** — Company origin story, mission statement, vision, and core values grid.
3. **Services** — Six service categories (Software Dev, IT Consultancy, Design, Networking, Training, Digital Marketing), each with expandable detail panels.
4. **Why Us** — Six differentiating reasons with icons, backed by a CTA strip.
5. **Portfolio** — A filterable grid of delivered projects, filterable by category.
6. **Team** — Profile cards for core team members with roles and social links.
7. **Testimonials** — An auto-advancing slider of client testimonials.
8. **Contact** — A contact form alongside cards for address, phone, and email.

---

## Brand Guidelines

### Color Palette

| Swatch | Name | Hex | Usage |
| --- | --- | --- | --- |
| ![Deep Navy](https://placehold.co/16x16/05173d/05173d.png) | Deep Navy | `#05173d` | Primary background, headers |
| ![Sky Blue](https://placehold.co/16x16/29c4f8/29c4f8.png) | Sky Blue | `#29c4f8` | Accents, highlights, logo mark |
| ![Gold](https://placehold.co/16x16/ffb007/ffb007.png) | Gold | `#ffb007` | Secondary accent, warmth |
| ![Medium Blue](https://placehold.co/16x16/1171b4/1171b4.png) | Medium Blue | `#1171b4` | Supporting elements, cards |

### Typography

- **Poppins** — clean geometric sans-serif for body text and UI elements
- **StretchPro** — wide futuristic sans-serif for display headings

---

## Customization

After cloning, update the following to reflect real business data:

| What to change | Where |
| --- | --- |
| Phone & email | `src/sections/Contact.jsx`, `src/components/Footer.jsx` |
| Team names, photos & bios | `src/sections/Team.jsx` |
| Portfolio projects & screenshots | `src/sections/Portfolio.jsx` |
| Client testimonials | `src/sections/Testimonials.jsx` |
| Social media links | `src/components/Footer.jsx` |
| Site title & meta tags | `index.html` |
| Favicon | `public/favicon.svg` |

---

## Deployment

### Netlify (Recommended — drag & drop)

```bash
npm run build
# Then drag the /dist folder to netlify.com/drop
```

### Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Vercel

```bash
npm run build
npx vercel --prod
```

### Traditional / cPanel Hosting

```bash
npm run build
# Upload the contents of /dist to your public_html or www directory
```

> No server-side runtime is required — the build output is entirely static HTML, CSS, and JS.

---

**© 2025 Mehens Technologies Limited. All Rights Reserved.**
Abuja, FCT, Nigeria · [info@mehenstechnology.com](mailto:info@mehenstechnology.com)
