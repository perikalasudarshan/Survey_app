# Survey & Analytics Builder (MERN)

This repository contains a Vite + React frontend and an Express + MongoDB backend (MERN stack).

Quick start (development)

1. Frontend (client/):

   - The frontend has been moved to the `client/` folder. From the repo root run:

     npm run client:dev

   - Or run the client directly:

     cd client
     npm install
     npm run dev

   - Frontend dev server runs on the port Vite uses (see console), typically http://localhost:5173

2. Backend (local MongoDB):

   - If you have MongoDB running locally, copy `.env.example` inside `server/` to `.env` and start the server:

     cd server
     npm install
     npm run dev

   - Server runs on http://localhost:5000 and exposes API under `/api`.

3. Docker (recommended for consistent local environment / production):

   - Development (mongo + server):

     docker compose up --build

   - Production (builds server + client into a single image and mongo):

     docker compose -f docker-compose.prod.yml up --build -d

   - After prod compose, the backend + built client will be reachable at http://localhost:5000

Notes

- Frontend API base URL can be configured with `VITE_API_URL` in `client/.env` (see `client/.env.example`).
- The frontend `src/utils/api.ts` has real fetch-based API calls and will talk to the backend at the configured API URL.
- The backend is minimal and intended as a starting point: add validation, tests, logging, and production hardening for production use.

  # Survey & Analytics Builder

  This is a code bundle for Survey & Analytics Builder. The original project is available at https://www.figma.com/design/dxNBsSGtAIL1OoY0mxcQPJ/Survey---Analytics-Builder.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  