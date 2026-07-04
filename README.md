# ThreatWatch

A Node.js/Express threat-intelligence monitoring platform that automatically aggregates security advisories and threat data, with JWT-authenticated REST APIs.

## Features
- Automated cron job pulling live GitHub Security Advisories every 30 minutes
- Deduplication logic to avoid duplicate threat entries
- JWT-based authentication (register/login) protecting all threat routes
- Full CRUD REST API for threat records (create, list, view, update status)
- PostgreSQL for persistent storage

## Tech Stack
Node.js, Express, PostgreSQL, node-cron, JWT, bcrypt, Axios

## API Endpoints
- `POST /auth/register` — create a user
- `POST /auth/login` — get JWT token
- `GET /threats` — list all threats (auth required)
- `GET /threats/:id` — get single threat (auth required)
- `POST /threats` — manually add a threat (auth required)
- `PATCH /threats/:id/status` — update threat status (auth required)

## Setup
1. `npm install`
2. Create `.env` with `PORT`, `DB_*`, and `JWT_SECRET` variables
3. Create PostgreSQL database and run the schema (see `/sql` if added)
4. `npm run dev`