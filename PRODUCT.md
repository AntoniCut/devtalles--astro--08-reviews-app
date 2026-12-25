# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are both:

- The course author following DevTalles Astro section 17 (Server Islands and Prisma), practicing Server Actions, static place pages, Server Islands, and VPS deploy.
- A visitor of the public demo who opens the deployed app to browse places and their ratings.

## Product Purpose

Reviews App lists places, opens a place detail, and shows each place rating and deferred availability. Success is completing that browse flow in the course project and on the public demo.

The current request also adds a shared header with the favicon and the label `08 - Review App` on every page.

## Positioning

This is the section 17 DevTalles Reviews App: Astro Server Islands and Prisma against Neon, deployed under `/astro/08-reviews-app`. A neighboring demo could list places; it would not truthfully copy this course path, stack, and deploy subdirectory.

## Operating Context

- Local development with the Astro dev server.
- Public demo at `https://devtalles.antonydev.tech/astro/08-reviews-app`.
- Course material lives outside this repository.

## Capabilities and Constraints

Confirmed:

- List places on `/`.
- Open `/place/[id]` with description, rating, image, and availability loaded as a Server Island.
- Show a 404 page when the route does not exist.
- UI copy and code comments are in Spanish, except the requested header label `08 - Review App`.
- Stack: Astro 7, Tailwind v4, Prisma 5, PostgreSQL on Neon, `@astrojs/node`, `ClientRouter`.
- No React or other UI integrations.
- Preserve the current course look: Tailwind, dark place cards, gray page background.

Undecided / out of current scope:

- Creating new reviews, login, or other write flows were not confirmed.

## Brand Commitments

- Product name in the UI title: Reviews App.
- Favicon: `public/astro-server-islands.svg`.
- Requested header label: `08 - Review App`.

## Evidence on Hand

- Place records and ratings come from the Neon database through Prisma.
- Place images live under `public/assets/images/`.
- No customer testimonials, press, or marketing claims.

## Product Principles

- Follow the requested course class or explicit user request; do not invent product features.
- Keep the browse flow obvious: list, detail, rating, availability.
- Preserve Spanish UI copy unless the user names a different string.
- Keep deploy constraints: `base` path, `withBase()`, and the VPS subdirectory.
- Prefer the incumbent course visual system unless the user asks for a redesign.
