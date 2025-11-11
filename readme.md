# Favorite Movies & TV Shows API

Simple REST backend using Node.js, Express, Prisma and PostgreSQL to manage favorite movies and TV shows.

## Features
- Add a new entry (Movie or TV Show)
- List entries with pagination and optional search by title
- Update an entry by ID
- Delete an entry by ID

## Tech
- Node.js + Express
- Prisma ORM + PostgreSQL
- Joi for request validation

## Database / Migrations

Prisma schema is in `prisma/schema.prisma`. Use `npx prisma migrate dev` to run migrations (we included `npm run prisma:migrate` script).

## Seed Data

Seed script is `prisma/seed.js` and creates 2 movies and 2 TV shows.

## Quick setup (Windows PowerShell)

1. Install dependencies

```powershell
npm install
```

2. Create a `.env` and set `DATABASE_URL` to your Postgres connection string. Example:

```powershell
DATABASE_URL = "postgresql://postgres:password@localhost:5432/favorites?schema=public"
```

3. Generate Prisma client and run migrations

```powershell
npm run prisma:generate
# then create the migration (this will prompt and create the DB tables)
npm run prisma:migrate
```

4. Seed sample data

```powershell
npm run seed
```

5. Start server

```powershell
npm run dev
```

Server will run on PORT from .env or 4000 by default.

## API Endpoints

- POST /api/entries
  - body: { title, type: "Movie" | "TV Show", director, budget, location, duration, year }
- GET /api/entries?page=1&limit=10&search=matrix
  - returns paginated items and total
- PUT /api/entries/:id
  - updates an entry
- DELETE /api/entries/:id
  - deletes an entry


