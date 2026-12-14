# POSTLY — Digital Letter Studio

> **Create a letter. Design the experience. Seal it. Send someone a link. Let them discover it.**  
> *POSTLY — A little more personal than a message.*

POSTLY is a full-stack web application designed to make online correspondence personal and expressive. Users can compose digital letters, customize stationery aesthetics, typography, decorative stickers, wax seals, and background soundtracks, and share a unique link where recipients open an interactive animated envelope.

---

## Features

- **Interactive Letter Studio (`/studio`):** Live composition and preview with customizable paper styles, typography, wax seal emblems, decorative stickers, hidden notes, and optional soundtrack settings[cite: 4, 6].
- **Interactive Envelope Experience (`/letter/:slug`):** Shareable recipient links featuring an animated envelope and wax-seal opening interaction[cite: 4, 6].
- **Template Gallery (`/templates`):** Pre-designed starter aesthetics for quick letter creation[cite: 4, 6].
- **The Mailbox Dashboard (`/dashboard`):** Centralized view for managing drafts, published letters, and view counts[cite: 4, 6].
- **Fallback Demo Mode:** Runs seamlessly out of the box with built-in in-memory demo data even when no live MongoDB instance is connected.

---

## Tech Stack

- **Frontend:** React.js, Vite, React Router, HTML5, CSS3[cite: 4, 6]
- **Backend:** Node.js, Express.js[cite: 4, 6]
- **Database & ODM:** MongoDB, Mongoose[cite: 4, 6]
- **Deployment:** Render (Single-service Blueprint via `render.yaml`)[cite: 2, 5]

---

## Project Structure

```text
POSTLY/
├── client/                  # Frontend: React + Vite
│   ├── public/
│   │   ├── assets/          # Static illustrations & postage assets
│   │   └── stickers/        # SVG stickers and wax seal emblems
│   └── src/
│       ├── components/      # Navbar, Envelope, LetterCanvas, PhotoGallery, MusicPlayer, StickerPanel
│       ├── context/         # Auth & Studio state providers
│       ├── hooks/           # Custom hooks (autosave, letter state)
│       ├── pages/           # Home, Login, Dashboard, Studio, Templates, ViewLetter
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
├── DEPLOYMENT.md            # Render deployment checklist & notes
├── package.json             # Root build & start scripts
├── render.yaml              # Render Blueprint configuration
└── README.md
```[cite: 2, 3, 4, 5]

---

## Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- Optional: [MongoDB Atlas](https://www.mongodb.com/atlas) URI (not required for demo mode)

### 1. Start the Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env   # Optional: configure MONGO_URI & JWT_SECRET
npm run dev
