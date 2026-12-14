# POSTLY — Digital Letter Studio

> **Create a letter. Design the experience. Seal it. Send someone a link. Let them discover it.**
>
> *POSTLY — A little more personal than a message.*

This repository is the foundational demo layout for **POSTLY**, an interactive digital correspondence platform.

## Project Structure

```text
POSTLY/
├── client/                  # Frontend: React + Vite
│   ├── public/
│   │   ├── assets/          # Static illustrations & postage assets
│   │   └── stickers/        # SVG stickers and wax seal emblems
│   └── src/
│       ├── components/      # Navbar, Envelope, LetterCanvas, PhotoGallery, MusicPlayer, StickerPanel
│       ├── pages/           # Home, Login, Dashboard, Studio, Templates, ViewLetter
│       ├── context/         # Auth & Studio state providers
│       ├── hooks/           # Custom hooks (autosave, letter state)
│       ├── services/        # API client helpers
│       ├── styles/          # Global stationery & theme styles
│       ├── App.jsx
│       └── main.jsx
├── server/                  # Backend: Node.js + Express + Mongoose
│   ├── config/              # Database configuration
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth & error handling middleware
│   ├── models/              # User, Letter, Template, Media, Response
│   ├── routes/              # Express API routes
│   └── server.js            # Express application entry point
└── README.md
```

## Quick Start

### 1. Backend (`server/`)

```bash
cd server
npm install
cp .env.example .env   # Optional: configure MONGO_URI & JWT_SECRET
npm run dev
```

The API server starts on `http://localhost:5000` (with `/api/health` and demo endpoints ready even without a live MongoDB instance).

### 2. Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

The Vite dev server starts on `http://localhost:5173` and proxies `/api` requests to the backend.

## Single-Server Deployment (Render / Railway)

The Express server automatically serves `client/dist` when present:

- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Optional Env Vars:** `MONGO_URI`, `JWT_SECRET`

## Included Foundation Routes

- `/` — **The Post Office** (Landing page + interactive envelope preview)
- `/studio` — **Letter Studio** (Live customization & block preview)
- `/templates` — **Templates** (Starter aesthetics)
- `/dashboard` — **The Mailbox** (Drafts, published letters & stats demo)
- `/letter/:slug` — **Recipient Experience** (Click the wax seal to open your mail)
- `/login` — **Sign In / Sign Up** (Auth foundation)
