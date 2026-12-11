# 🧽 Atlas Limpeza e Conservação — Landing Page

A landing page for **Atlas Limpeza e Conservação**, a cleaning, sanitization and surface restoration company based in São José do Rio Preto/SP, Brazil. Built with **TanStack Start (React 19 + SSR)**, **Tailwind CSS v4** and **shadcn/ui**, the page showcases real before/after results from the company's jobs and routes every call to action to WhatsApp. It is packaged as a Docker image and runs as a Node server on a VPS managed by EasyPanel.

---

## 🔗 Deploy

### 🔗 Access the page published here:

👉 https://atlaslimpeza.com

---

## Table of Contents

- [🔗 Deploy](#-deploy)
- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Application Architecture](#application-architecture)
  - [Routing & Rendering](#routing--rendering)
  - [Central Data](#central-data)
  - [Page Content](#page-content)
  - [Assets](#assets)
- [Sections & Features](#sections--features)
- [📱 Mobile First & Responsiveness](#-mobile-first--responsiveness)
- [Getting Started](#getting-started)
- [🐳 Docker](#-docker)
- [🚀 Deployment (VPS + EasyPanel)](#-deployment-vps--easypanel)
- [Scripts & Tests](#scripts--tests)
- [External Dependencies](#external-dependencies)
- [License](#license)

---

## Project Overview

Single-page commercial landing page for a cleaning and conservation company. Includes:

- Sticky header with in-page navigation, mobile menu and WhatsApp CTA
- Hero section with background photo, dual CTAs and a one-time entrance animation
- Service cards with an expandable "Learn more" panel and a per-service quote button
- Interactive before/after comparison (`clip-path` slider) with **12 real projects** in a fixed 1:1 frame
- Infinite, continuous customer logo marquee (CSS only, pauses on hover)
- Company facts grid (team size, service radius, minimum scheduling notice)
- Company address with a one-click **Google Maps directions** link
- Four-step service process
- Pre-filled WhatsApp messages, including the service name when a quote is requested from a card
- Footer with navigation, service links, contact info and developer credit

The project was bootstrapped on [Lovable](https://lovable.dev) and then moved to this repository, where the content, real photos, layout adjustments and the Docker/VPS deployment were added.

---

## Tech Stack

| Layer      | Technology                                                        |
| ---------- | ----------------------------------------------------------------- |
| Framework  | TanStack Start (React 19, TanStack Router, server-side rendering) |
| Build      | Vite 8 + Nitro (`node-server` preset for production)              |
| Language   | TypeScript                                                        |
| Styling    | Tailwind CSS v4 + custom CSS (`src/styles.css`)                   |
| UI         | shadcn/ui (Radix UI) — only `Button` is used on the page          |
| Icons      | lucide-react                                                      |
| Font       | Manrope (Google Fonts)                                            |
| Tests      | Vitest + Testing Library                                          |
| Deployment | Docker (multi-stage) on a VPS managed by EasyPanel                |

---

## Project Structure

```
Landing-Page-Atlas-Limpeza/
├── Dockerfile                 ← dev, build and prod stages
├── docker-compose.yml         ← local dev (8080) and prod profile (3000)
├── .npmrc                     ← legacy-peer-deps (required by npm)
├── package.json
├── vite.config.ts             ← Lovable Vite preset + optional file-watch polling
├── vitest.config.ts
├── public/
│   ├── favicon.ico
│   └── robots.txt
└── src/
    ├── routes/
    │   ├── __root.tsx         ← HTML shell, meta tags, fonts, 404 and error pages
    │   └── index.tsx          ← the landing page (all sections)
    ├── lib/
    │   ├── atlas.ts           ← company data, WhatsApp and Maps URL builders
    │   └── utils.ts
    ├── assets/
    │   ├── logo.webp
    │   ├── fotos/             ← hero image + before/after photos (.webp)
    │   └── customers/         ← customer logos (.webp)
    ├── components/ui/         ← shadcn/ui components
    ├── styles.css             ← Tailwind theme + all section styles
    ├── test/                  ← Vitest tests
    ├── router.tsx
    ├── server.ts              ← SSR entry with error handling
    └── start.ts               ← request middleware (errors, CSRF)
```

---

## Application Architecture

### Routing & Rendering

The site has a single route (`/`), defined in `src/routes/index.tsx` with TanStack Router's file-based routing. Pages are rendered on the server and hydrated in the browser, so the HTML arrives complete (good for SEO and first load). `src/routes/__root.tsx` holds the document shell: meta tags, Google Fonts, favicon, and the 404 and error pages.

Interactivity is handled with React state in the page component:

| State          | Purpose                                                   |
| -------------- | --------------------------------------------------------- |
| `menuOpen`     | Opens and closes the mobile navigation                    |
| `expanded`     | Which service card has its "Learn more" panel open        |
| `projectIndex` | Which before/after project is selected                    |
| `comparison`   | Slider position (0–100), applied as a CSS custom property |

### Central Data

`src/lib/atlas.ts` is the **single source of truth for company data**. Contact number, service radius, scheduling notice, team size and address live here, and every CTA, label and link is built from it:

```ts
export const atlas = {
  whatsapp: "5517981632715",
  coverageKm: 100,
  noticeDays: 3,
  directEmployees: 3,
  operationalSupport: 3,
  address: {
    street: "R. Onófre Gomes de Carvalho, 77 - Conj. Hab. São Deocleciano",
    city: "São José do Rio Preto - SP, 15057-190",
  },
};
```

| Export              | Description                                                                  |
| ------------------- | ---------------------------------------------------------------------------- |
| `atlas`             | Company data shown across the page                                           |
| `whatsappUrl()`     | Builds a `wa.me` link with a pre-filled message, optionally naming a service |
| `mapsDirectionsUrl` | Google Maps link that opens directly in directions mode to the company       |

These rules are covered by unit tests in `src/test/atlas.test.ts`.

### Page Content

Section content (services, before/after projects, customers and navigation) is declared as typed arrays at the top of `src/routes/index.tsx`. To add a project, for example, add its photos to `src/assets/fotos/`, import them and add one entry to `projects`:

```tsx
{
  name: "Garagem",
  caption: "Limpeza de piso de garagem",
  before: garagem1Antes,
  after: garagem1Depois,
},
```

### Assets

All images are local `.webp` files imported through Vite, so they are fingerprinted and bundled with the build:

| Folder                  | Content                                                                        |
| ----------------------- | ------------------------------------------------------------------------------ |
| `src/assets/fotos/`     | Hero image and before/after pairs (`<name>-antes.webp` / `<name>-depois.webp`) |
| `src/assets/customers/` | Customer logos (`logo_<customer>.webp`)                                        |
| `src/assets/logo.webp`  | Company logo (header and footer)                                               |
| `public/`               | Favicon and `robots.txt`, served from the site root                            |

---

## Sections & Features

| Section             | Details                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Header**          | Sticky logo, navigation links, "Fale com a Atlas" WhatsApp CTA, mobile menu                                   |
| **Hero**            | Background photo, headline, dual CTAs (quote + services), service area, entrance animation                    |
| **Trust band**      | Three short brand commitments with icons                                                                      |
| **Services**        | 4 service cards with photo, description, expandable detail list and per-service WhatsApp quote                |
| **Results**         | 12 before/after projects, 1:1 `clip-path` slider (mouse, touch and keyboard), slider resets on project change |
| **Differentials**   | Photo + four reasons to choose Atlas                                                                          |
| **Customers**       | Infinite logo marquee built with a duplicated list and a CSS `translateX(-50%)` loop; pauses on hover         |
| **About**           | Company text, facts grid (3 direct employees, 3 support staff, 100 km radius, 3-day notice) and photo         |
| **Location**        | City, service radius, full address and "Como chegar" link to Google Maps directions                           |
| **Process**         | Four numbered steps: contact, assessment, quote, scheduling                                                   |
| **Contact**         | Closing CTA with WhatsApp button and phone number                                                             |
| **Footer**          | Logo, navigation, service links, contact info, copyright and developer credit                                 |
| **Floating button** | WhatsApp shortcut fixed on screen                                                                             |

---

## 📱 Mobile First & Responsiveness

The page is fully responsive, with breakpoints at **1100px**, **767px** and **370px**:

- Header navigation collapses into a toggle menu on mobile
- Service cards go from 4 columns to 2
- The before/after project list becomes a horizontally scrolling row
- The before/after frame stays square (1:1) and takes the full width on mobile
- Customer logos: 300px wide on desktop, 280px on mobile
- Multi-column sections (about, differentials, contact, footer) stack vertically

Accessibility: visible keyboard focus, keyboard-operable comparison slider, descriptive `alt` text, duplicated marquee items hidden from screen readers, and `prefers-reduced-motion` support (animations are turned off; the logo marquee becomes a static, scrollable row).

---

## Getting Started

Requires **Node.js 22+** (or Bun).

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:8080)
npm run dev
```

> The `.npmrc` file sets `legacy-peer-deps=true`. Without it, npm 10 fails to resolve the peer dependencies of Vite 8 + Nitro. Bun (used by Lovable) does not need it.

---

## 🐳 Docker

The `Dockerfile` has four stages: `deps` → `dev` → `build` → `prod`.

```bash
# Development with hot reload (http://localhost:8080)
docker compose up --build

# Production build, same as the VPS (http://localhost:3000)
docker compose --profile prod up --build atlas-prod
```

- In development, the source code is mounted as a volume and `node_modules` stays in a container volume (Linux binaries).
- On WSL with the project under `/mnt/c/...`, set `VITE_USE_POLLING=true` in `docker-compose.yml` so file changes are detected. Keeping the project inside the WSL file system (`~/...`) is faster and does not need polling.
- After changing `package.json`, rebuild the dev image: `docker compose build atlas-dev`.

---

## 🚀 Deployment (VPS + EasyPanel)

The site runs at **https://atlaslimpeza.com** on a VPS managed by EasyPanel, built straight from this repository.

| Setting       | Value                                                                       |
| ------------- | --------------------------------------------------------------------------- |
| Source        | GitHub — `KelvesMoura/Landing-Page-Atlas-Limpeza`, branch `main`            |
| Build         | Dockerfile (`Dockerfile`, build path `/`)                                   |
| Target stage  | `prod` (last stage, used by default)                                        |
| App port      | `3000`                                                                      |
| Env variables | None required (`NITRO_PRESET`, `HOST` and `PORT` are set in the Dockerfile) |
| Auto deploy   | GitHub webhook → EasyPanel deployment trigger, on push                      |

> **Why `NITRO_PRESET=node-server`?** The Lovable Vite preset targets Cloudflare by default. Setting this preset in the build stage produces a standalone Node server (`node .output/server/index.mjs`), so the production image only needs the `.output` folder and no `node_modules`.

---

## Scripts & Tests

| Script               | Description                      |
| -------------------- | -------------------------------- |
| `npm run dev`        | Development server               |
| `npm run build`      | Production build                 |
| `npm run preview`    | Preview the production build     |
| `npm test`           | Run the test suite once (Vitest) |
| `npm run test:watch` | Run tests in watch mode          |
| `npm run lint`       | ESLint                           |
| `npm run format`     | Prettier                         |

Tests cover the business rules in `atlas.ts` (WhatsApp number and messages, 100 km radius, 3-day notice, team size) and check that the `/` route resolves.

---

## External Dependencies

| Dependency  | Source          | Purpose                           |
| ----------- | --------------- | --------------------------------- |
| Manrope     | Google Fonts    | Typeface for the whole page       |
| WhatsApp    | `wa.me` links   | Quote requests and contact        |
| Google Maps | Link (no embed) | Directions to the company address |

All images, the logo and the favicon are served from the project itself.

---

## License

This project is proprietary to **Atlas Limpeza e Conservação**. Developed and maintained by [M2K Soluções](https://kelvesmoura.com).

---

## 🔗 Repository

```bash
git clone https://github.com/KelvesMoura/Landing-Page-Atlas-Limpeza.git
```
