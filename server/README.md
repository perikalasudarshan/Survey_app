# Survey Analytics Backend (Express + MongoDB)

This folder contains a minimal Express + MongoDB backend for the Survey & Analytics Builder.

Quick start

1. Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

   npm install

3. Run in development (requires nodemon):

   npm run dev

4. Server runs on `http://localhost:5000` by default. API endpoints are under `/api`.

Key endpoints

- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- CRUD /api/surveys (protected — requires Authorization: Bearer <token>)
- POST /api/responses { surveyId, answers } (public: submit a response)
- GET /api/responses/survey/:surveyId
- GET /api/responses/analytics/:surveyId

This is a minimal scaffold intended to be expanded with validation, tests, and production hardening.
