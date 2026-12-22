# Ghumo Indiaa

### A responsive travel website built with Next.js

![Next.js](https://img.shields.io/badge/Next.js-App_Router-111111?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Frontend](https://img.shields.io/badge/Scope-Frontend_Only-FF7B0D)

Explore Delhi, Agra and Rajasthan through a beach-led homepage, destination discovery, interactive tour packages and a complete enquiry experience.

A from-scratch recreation of [ghumoindiaa.com](https://ghumoindiaa.com/), based on visual inspection of all five main pages. No original WordPress templates, stylesheets or JavaScript are used. This is an independent frontend demonstration, not the official booking website.

![Ghumo Indiaa desktop homepage preview](docs/preview.png)

**[Features](#interactions)** · **[Quick start](#run-locally)** · **[Page map](#pages)** · **[Verification](docs/verification.md)** · **[Asset sources](docs/assets.md)**

## Run locally

Requires Node.js 20.9+ and npm.

```sh
npm ci
npm run dev
```

Open **http://localhost:3005**.

```sh
npm run build
npm start
npm run typecheck
npm run lint
npm run test:e2e
```

The Playwright configuration uses installed Google Chrome. For CI without Chrome, install Playwright Chromium and remove `channel: 'chrome'` from the configuration. The included GitHub Actions workflow checks lint, TypeScript and the production build on every push and pull request.

### Validation

| Check                            | Result                                              |
| -------------------------------- | --------------------------------------------------- |
| Production build                 | Passed                                              |
| Strict TypeScript                | Passed                                              |
| ESLint                           | Passed, no warnings                                 |
| Desktop and mobile browser tests | 17 passed; one redundant mobile width sweep skipped |
| Responsive checks                | 320px, 390px, 768px, 1024px and 1440px              |

See [verification notes](docs/verification.md) for the tested flows. Fifteen full-page captures are available in [docs/screenshots](docs/screenshots).

## Stack

- Next.js App Router, React and strict TypeScript
- Tailwind CSS v4 with semantic component CSS and shared design tokens
- Lucide React icons; original public logo, photos and flight-path image assets
- Motion for menu, tabs, layout changes and review transitions
- Lenis for smooth scrolling
- Intersection Observer for progressive scroll reveals; Next Image native lazy loading
- Local Rubik and DM Sans fonts, with no runtime Google Fonts dependency

## Pages

| Route                             | Content                                                           |
| --------------------------------- | ----------------------------------------------------------------- |
| `/`                               | Beach hero, destinations, About, tabbed packages, reviews, footer |
| `/about-us`                       | About page and traveler illustration                              |
| `/tour-packages`                  | Six unique tours, grouped by Delhi, Agra and Rajasthan            |
| `/tour-packages?destination=Agra` | Selected destination and working tabs                             |
| `/tour-packages/[slug]`           | Six static tour detail pages and booking enquiry                  |
| `/tour-blogs`                     | Reference's current empty article index                           |
| `/contact`                        | Google map, address, email and telephone links                    |

## Source organization

```text
src/app/             Routes, metadata and global styles
src/components/      Shared navigation, sections, tours, booking and providers
src/lib/data.ts      Editable static destinations, packages and contact data
public/images/       Locally stored reference image assets
public/fonts/        Self-hosted font files
tests/               Desktop/mobile end-to-end checks
docs/                Reference notes, asset provenance and QA evidence
```

## Interactions

- Responsive menu with current-page state and Escape dismissal.
- Destination cards open a correctly filtered package list.
- Package tabs support click, arrow keys, Home and End.
- Sort packages by price or duration.
- Tour cards link to an individual itinerary overview.
- Booking enquiries use native validation, accessible modal focus handling and an editable confirmation step. No network request occurs until the user follows the WhatsApp link; no purchase or reservation is made by this app.
- Reviews have previous/next controls, direct selection and auto advance; auto advance pauses on hover/focus and respects reduced motion.
- Functional phone/email/map/WhatsApp links; no placeholder `#` navigation.
- Graceful 404 and content readable with JavaScript disabled.

## Reference fidelity and scope

The five reference pages were inspected at desktop and mobile sizes. This recreation preserves their visual structure, typography, colors, imagery and principal content hierarchy. The reference includes broken footer links, blank controls, misspellings, hidden duplicate sample cards and missing article content. The recreation corrects broken navigation and provides functional frontend enquiry/detail flows. Small body-copy passages and display-only review text are original demo copy; they are not a verified live review feed. The blog is intentionally empty because the reference has no articles. This is a close recreation, not a claim of pixel-for-pixel certification.

All business contact information and reference package starting prices come from the public reference. Real availability, inclusions and prices must be confirmed with its owner. No backend, CRM, payment flow or database is included, as requested.

This local preview uses `noindex, nofollow` to prevent accidental indexing of a duplicate reference site. Before an authorized production launch, set the real domain metadata, review asset rights, confirm business details and change indexing settings.

See `docs/assets.md` for image sources. The source project does not depend on the reference website being available at runtime. Only the map iframe and optional outbound contact links use external services.

## Deploying a live preview

Import this repository into a Next.js-compatible host such as Vercel. Select the **Next.js** preset, keep the root directory as `.`, and use `npm run build`. No environment variables or database setup are required. The image optimizer requires a Next.js runtime; this project is not configured as a plain static GitHub Pages export.

Publishing this repository does not publish the website. The local preview runs on port `3005`; the production host manages its own port.

## Assets and licensing

This repository contains original implementation code plus reference brand assets and photography. No blanket open-source license is asserted over the reference logo, images or brand. Consult [asset provenance](docs/assets.md) and obtain appropriate permissions before public commercial reuse. Local fonts include their SIL Open Font License files under `public/fonts/`.
