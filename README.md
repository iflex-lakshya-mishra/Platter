# Platter

Platter is a food ordering project with a React web client and an Express API backed by MongoDB. The API supports account authentication, restaurant and menu management, orders, and reviews. Login and registration forms connect to the API. The home, about, products, cart, and orders screens are placeholders; the web ordering experience is not implemented yet. Restaurant search and all analytics endpoints return HTTP 501.

## Features

- Register and log in as a customer or restaurant owner, with short lived access tokens and rotating refresh tokens in an HTTP only cookie.
- Browse and manage restaurants and menu items through the API.
- Place customer orders, allow owners to update order status, and submit reviews for delivered orders.
- Seed MongoDB with generated restaurants, menus, users, orders, and reviews.
- A Vite and React Platter client with working login and registration forms, session restoration, protected routes, and logout.
- Home, about, products, cart, and orders routes currently render placeholder labels.

## Tech stack

- Client: React 19, React Router, Vite, Tailwind CSS 4, Axios
- Server: Node.js, Express 5, MongoDB, Mongoose, JWT, bcryptjs
- Seed data: Faker

## Requirements

- Node.js and npm
- MongoDB for server routes and seeding

## Setup

Install each app's dependencies from its folder:

```sh
cd server
npm ci
cd ../client
npm ci
```

Copy the root `.env.example` to `server/.env` and `client/.env`, then fill the applicable values. Keep the example file value free.

## Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Client | Base URL for Axios API requests |
| `PORT` | Server | HTTP port (defaults to 3000) |
| `NODE_ENV` | Server | Runtime mode; controls whether the refresh cookie is secure |
| `MONGO_URI` | Server | MongoDB connection string |
| `ACCESS_TOKEN_SECRET` | Server | JWT access token signing secret |
| `REFRESH_TOKEN_SECRET` | Server | JWT refresh token signing secret |
| `OWNER_REGISTRATION_CODE` | Server | Required server-side invitation code for creating owner accounts |
| `ACCESS_TOKEN_EXPIRY` | Server | Access token lifetime (defaults to `15m`) |
| `REFRESH_TOKEN_EXPIRY` | Server | Refresh token lifetime (defaults to `7d`) |
| `CUSTOMER_COUNT` | Seed script | Number of generated customers |
| `OWNER_COUNT` | Seed script | Number of generated owners |
| `RESTAURANT_COUNT` | Seed script | Number of generated restaurants |
| `ORDER_COUNT` | Seed script | Number of generated orders |
| `REVIEW_COUNT` | Seed script | Number of generated reviews |
| `SEED_END_DATE` | Seed script | Optional end date for generated order dates |

## Run

Start the API after configuring MongoDB and the two token secrets:

```sh
cd server
npm run dev
```

The API listens on port 3000 by default and exposes a health response at `/`. Start the client separately:

```sh
cd client
npm run dev
```

Vite serves the client at `http://localhost:5173` by default. The API CORS configuration currently allows that origin.

The server also provides `npm start` for a non-watch run and `npm run seed` to populate MongoDB. **The seed command deletes existing collections before inserting data, and its default dataset is very large.** Set smaller `*_COUNT` values before using it on a development database. The documented demo password is only for accounts created by the seed script; it is not a general project login or a password to reuse.

## Checks

- Client: `npm run build` and `npm run lint`
- Server: no build, test, or lint scripts are currently defined
- Neither package currently defines a test script

## Project structure

```text
client/
  public/                  Static icons and favicon
  src/api/                 Axios client
  src/context/             Client authentication state
  src/layouts/             Customer and owner layout components
  src/pages/               Authentication and main route screens
  src/routers/             Client route setup and protection
  package.json             Client scripts and dependencies
server/
  src/config/              Environment and MongoDB setup
  src/controllers/         API route handlers
  src/middlewares/         Authentication and error handling
  src/models/              Mongoose models
  src/routes/              Express route definitions
  src/seed/                Generated seed data and seeding script
  src/utils/               Token, pagination, and ownership helpers
  src/app.js               Express app and middleware wiring
  src/server.js            Database connection and server startup
  package.json             Server scripts and dependencies
.env.example               Variable names for local configuration
.gitignore                 Shared ignore rules
```
