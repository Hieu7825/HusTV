# HusTV

A full-stack movie streaming platform with paid memberships: users browse and watch films, subscribe through Stripe, and admins manage the catalogue and plans from a dashboard.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Node.js / Express 5 · MongoDB (Mongoose) · Clerk · Stripe · Inngest · Cloudinary

[Tiếng Việt](README.vi.md)

![Home page, dark mode](./HusTV/client/src/assets/image/home_dark.png)

## Features

**For viewers**
- Sign up and sign in with Clerk (Google or email).
- Home page with a hero carousel, genre filters and real-time search.
- Movie pages with trailer, plot, cast, runtime and user ratings.
- Favourites list and saved watch progress.
- Paid membership plans through Stripe Checkout, kept in sync by Stripe webhooks.
- Video player for HLS or MP4 streams.
- Automatic light and dark theme.

**For admins**
- Dashboard with revenue, subscriptions, movie and member counts.
- Manage movies (stream link, poster, backdrop, trailer, details), genres and membership plans; plans sync with Stripe.

## How it works

- **Client:** React SPA built with Vite and Tailwind CSS v4.
- **Server:** Express 5 REST API with Clerk middleware for auth.
- **Payments:** Stripe Checkout creates the subscription; a webhook confirms payment and updates the membership in MongoDB.
- **Background jobs:** Inngest handles event-driven tasks, and a scheduled job checks subscription expiry.
- **Media:** images are stored on Cloudinary; emails go out over SMTP with Nodemailer.

## Project structure

```
HusTV/
├── client/   React + Vite frontend (pages, components, admin screens)
└── server/   Express API (controllers, models, routes, inngest, cron)
```

## Getting started

Requirements: Node.js 22+, a MongoDB database, and Clerk, Stripe, Cloudinary and Inngest accounts (free tiers work).

```bash
git clone https://github.com/Hieu7825/HusTV
cd HusTV/HusTV

# Backend
cd server
cp .env.example .env      # fill in your own keys
npm install
npm run server            # http://localhost:3000

# Frontend (in a second terminal)
cd ../client
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

## Tests

```bash
cd HusTV/client && npm test   # Vitest + Testing Library
cd HusTV/server && npm test   # Node's built-in test runner
```

GitHub Actions runs lint, tests and the production build on every push and pull request.

## Screenshots

| Light mode | Movie list |
| --- | --- |
| ![Home page, light mode](./HusTV/client/src/assets/image/home_light.png) | ![Movie list, dark mode](./HusTV/client/src/assets/image/movies_dark.png) |

## Next steps

- Deploy a public demo.
- Extend the tests to the payment and webhook flow.

## License

MIT
