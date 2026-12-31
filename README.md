# OverPace

OverPace is a small authentication app with a NestJS API, MongoDB storage, and a Next.js frontend. It currently includes the login and registration pages.

## Requirements

- Node.js 20 or newer and npm
- MongoDB running locally, or a MongoDB connection string
- PowerShell (the commands below are for Windows)

## Configure MongoDB and the backend

Open PowerShell in the repository root. Create a local environment file without overwriting an existing one:

```powershell
if (-not (Test-Path .\.env)) { Copy-Item .\.env.example .\.env }
```

Edit `.env` in the repository root:

```dotenv
PORT=8080
MONGO_URL=mongodb://127.0.0.1:27017/overpace_backend
```

The values above work with a local MongoDB server. If you use a hosted database, replace `MONGO_URL` with its connection string. Keep `.env` private; it is ignored by Git.

Install the backend dependencies and start the API:

```powershell
npm install
npm run start:dev
```

Keep this terminal running. The API listens at `http://localhost:8080/api/v1`.

## Configure and start the frontend

Open a second PowerShell window in the repository root. Create the frontend environment file without overwriting an existing one:

```powershell
if (-not (Test-Path .\frontend\.env.local)) { Copy-Item .\frontend\.env.local.example .\frontend\.env.local }
```

The default value in `frontend/.env.local` is:

```dotenv
BACKEND_URL=http://localhost:8080
```

Change it only if your backend is listening at a different address. Install frontend dependencies and start Next.js:

```powershell
Set-Location .\frontend
npm install
npm run dev
```

Open these pages in your browser:

- Login: `http://localhost:3000/login`
- Register: `http://localhost:3000/register`

The frontend forwards its `/api/*` requests to the backend configured by `BACKEND_URL`. Keep both terminals running while using the app. Press `Ctrl+C` in each terminal to stop the corresponding server.

## Authentication API

- `POST http://localhost:8080/api/v1/auth/register`
- `POST http://localhost:8080/api/v1/auth/login`

Registration accepts a name, email, and password. The backend derives the username from the normalized email address, hashes the password, and returns a user object without the password. Passwords must be 8–20 characters and contain at least one letter and one number. Login verifies the email and password and returns the safe user profile. Login does not issue a JWT or create a persistent authenticated session.

## Checks

From the repository root, run the backend tests, lint, and build:

```powershell
npm test
npm run lint
npm run build
```

For a frontend production build and type check:

```powershell
Set-Location .\frontend
npm run build
npm run typecheck
```

To serve the production frontend, run `npm run start` from `frontend` after building it.
