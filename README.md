# Barn Carts Customs

A luxury-dealership-style website for a golf cart business, built with Next.js, Prisma, and SQLite.

## Quick Start

```bash
npm install
npx prisma db push      # create the database
npx tsx prisma/seed.ts  # seed admin user + sample inventory
npm run dev             # http://localhost:3000
```

## Admin Portal

- URL: `/admin` (or "Dealer Login" in the site footer)
- Default login: **admin** / **barncarts2024**
- Change the password by updating the `AdminUser` row (hash with bcrypt), and set a strong
  `ADMIN_SESSION_SECRET` in `.env` before deploying.

From the admin you can:
- Add / edit / delete golf carts with multi-photo uploads, photo reordering, specs, features, pricing, and Available / Pending / Sold status
- Add / edit / delete accessories with photos and categories
- Mark items as **Featured** to surface them on the homepage
- View and manage customer inquiries (New / Contacted / Closed)

## Architecture

- **Next.js App Router** — public site in `src/app/(site)`, admin in `src/app/admin`
- **Prisma + SQLite** — schema in `prisma/schema.prisma`, database at `prisma/dev.db`
- **Image uploads** — stored in `uploads/` at the project root, served via the
  `/uploads/[...path]` route handler (works in production, unlike runtime writes to `public/`)
- **Auth** — HMAC-signed session cookie, bcrypt password hashing
- **Styling** — Tailwind CSS v4 with a custom luxury theme (deep crimson `#8b1e24`,
  dark navy `#10213a`, near-black `#07090d`) defined in `src/app/globals.css`

## Deploying

The app needs a persistent filesystem for SQLite (`prisma/dev.db`) and uploads (`uploads/`),
so host it on a VPS, Railway, Fly.io, Render, or similar (not serverless Vercel without
swapping to hosted Postgres + object storage).

```bash
npm run build
npm start
```
