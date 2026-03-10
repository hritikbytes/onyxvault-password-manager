# OnyxVault

A modern full-stack password manager built with React, Vite, Express, and MongoDB.

OnyxVault is a portfolio-focused application that demonstrates end-to-end CRUD architecture, polished UI design, and practical frontend-backend integration. Users can create, edit, delete, view, and copy credential entries through a responsive glassmorphism interface.

## Project Overview

OnyxVault is a full-stack web application for managing credentials in a centralized dashboard.

This project showcases:

- Frontend engineering with React component architecture and responsive UX patterns.
- Backend API design with Express and MongoDB for persistent data operations.
- Real-world state management for create, update, delete, and list workflows.
- Production-style project organization with separate frontend and backend services.

Note: This version is a strong CRUD foundation for portfolio presentation. Advanced security controls (for example encryption-at-rest and authentication) are listed in the roadmap.

## Features

- Add new credentials (`website`, `username`, `password`).
- Edit existing credentials inline through the same form workflow.
- Delete stored credentials with instant UI updates.
- Generate strong random passwords (16 characters with symbols).
- Toggle password visibility while entering credentials.
- Copy website, username, and password to clipboard.
- Toast-based success and error notifications for all key actions.
- Responsive UI with glassmorphism styling and icon-driven interactions.

## Technology Stack

### Frontend

- React 19
- Vite 7
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Lucide React (icons)
- React Toastify (notifications)
- UUID (client-side ID generation)

### Backend

- Node.js
- Express 5
- MongoDB Node Driver
- CORS
- dotenv
- body-parser

### Tooling

- ESLint 9
- Sharp (icon asset generation utility script)

## Architecture / Project Structure

```text
onyxvault-password-manager/
├── backend/
│   ├── server.js                # Express API and MongoDB operations
│   └── package.json             # Backend dependencies
├── public/
│   └── onyx.svg                 # App icon
├── scripts/
│   └── generate-icons.mjs       # Utility script to generate PNG icons from SVG
├── src/
│   ├── Components/
│   │   ├── Navbar.jsx           # Top navigation UI
│   │   └── Manager.jsx          # Credential manager logic + UI
│   ├── assets/icons/            # Icon assets
│   ├── App.jsx                  # Root composition
│   ├── index.css                # Theme + glassmorphism styles
│   └── main.jsx                 # React entry point
├── eslint.config.js
├── vite.config.js
└── package.json
```

## How It Works

1. React frontend sends requests to `http://localhost:3000/`.
2. Express handles `GET`, `POST`, `PUT`, and `DELETE` routes.
3. MongoDB persists credential documents in database `onyxvault`, collection `documents`.
4. UI state is synchronized after each successful API operation.

## Installation

### Prerequisites

- Node.js 18+
- npm
- MongoDB connection string

### 1) Clone Repository

```bash
git clone https://github.com/hritikbytes/onyxvault-password-manager.git
cd onyxvault-password-manager
```

### 2) Install Frontend Dependencies

```bash
npm install
```

### 3) Install Backend Dependencies

```bash
cd backend
npm install
```

## Environment Configuration

Create `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
```

### 4) Configure Environment Variables

If you have already created `backend/.env`, continue with backend startup.

### 5) Run Backend Server

From `backend/`:

```bash
node server.js
```

Backend runs on `http://localhost:3000`.

### 6) Run Frontend

From project root:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

## Screenshots / Demo

Add screenshots in `docs/screenshots/` and update paths below.

```md
![Dashboard](docs/screenshots/dashboard.png)
![Add Credential Form](docs/screenshots/add-credential.png)
![Password List](docs/screenshots/password-list.png)
```

Optional polished layout:

| Dashboard | Add Credential Form | Password List |
|---|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Add Credential Form](docs/screenshots/add-credential.png) | ![Password List](docs/screenshots/password-list.png) |

## Future Improvements

- Add user authentication (JWT + secure sessions).
- Encrypt sensitive fields before database storage.
- Add password strength meter and breach detection checks.
- Implement search, filter, and sort for large credential sets.
- Add pagination and optimistic updates for better scale.
- Introduce automated tests (unit, integration, API).
- Containerize frontend and backend with Docker.
- Add CI pipeline (lint, test, build) via GitHub Actions.
- Deploy production stack (Vercel/Netlify + Render/Railway + MongoDB Atlas).

## Author

**Hritik Sharma**

- GitHub: `https://github.com/hritikbytes`
- LinkedIn: `https://www.linkedin.com/in/hritiksharma0608`

---