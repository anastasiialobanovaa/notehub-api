# NoteHub API

REST API for [NoteHub](https://github.com/anastasiialobanovaa/NoteHub), a simple personal notes app.
Built with **Node.js**, **Express 5** and **MongoDB (Mongoose)**.

- Email + password registration and login
- Cookie-based sessions (`accessToken` for 15 minutes, `refreshToken` for 30 days, rotated on refresh)
- Every user sees and edits only their own notes; new accounts start empty
- Notes search, tag filter and pagination

## Getting started

```bash
npm install
cp .env.example .env   # then fill in MONGO_URL
npm run dev
```

The API runs on `http://localhost:3000` by default (set `PORT` to change it).

### Environment variables

| Name           | Required | Description                                                                 |
| -------------- | -------- | --------------------------------------------------------------------------- |
| `MONGO_URL`    | yes      | MongoDB connection string, with the database name, e.g. `.../notehub?...`    |
| `NODE_ENV`     | no       | Set to `production` in deployment (cookies become `Secure`)                 |
| `PORT`         | no       | Port to listen on (hosting providers set it automatically)                  |
| `CORS_ORIGINS` | no       | Comma-separated browser origins allowed to call the API with credentials    |

Never commit `.env` or the connection string.

## Endpoints

All request and response bodies are JSON. Routes marked 🔒 need a valid `accessToken` cookie.

### Auth

| Method | Path             | Body                  | Response                                  |
| ------ | ---------------- | --------------------- | ----------------------------------------- |
| POST   | `/auth/register` | `{ email, password }` | `201` user, sets session cookies; `409` if the email is taken |
| POST   | `/auth/login`    | `{ email, password }` | `200` user, sets session cookies; `401` on wrong credentials |
| POST   | `/auth/logout`   | –                     | `204`, removes the session and its cookies |
| GET    | `/auth/session`  | –                     | `200 { success: true }` and new cookies if the `refreshToken` cookie is valid, else `401` |
| POST   | `/auth/refresh`  | –                     | Same as `GET /auth/session`               |

Passwords must be 8–128 characters.

### User 🔒

| Method | Path        | Body           | Response                         |
| ------ | ----------- | -------------- | -------------------------------- |
| GET    | `/users/me` | –              | `{ email, username, avatar }`    |
| PATCH  | `/users/me` | `{ username }` | Updated user                     |

### Notes 🔒

| Method | Path         | Body / query                                  | Response                                               |
| ------ | ------------ | --------------------------------------------- | ------------------------------------------------------ |
| GET    | `/notes`     | `?page=1&perPage=12&search=text&tag=Work`     | `{ notes, page, perPage, totalItems, totalPages }`     |
| POST   | `/notes`     | `{ title, content?, tag? }`                   | `201` note                                             |
| GET    | `/notes/:id` | –                                             | Note, or `404`                                         |
| PATCH  | `/notes/:id` | Any of `{ title, content, tag }`              | Updated note                                           |
| DELETE | `/notes/:id` | –                                             | Deleted note                                           |

A note looks like `{ id, title, content, tag, createdAt, updatedAt }`.
Tags: `Todo`, `Work`, `Personal`, `Meeting`, `Shopping`. Notes are sorted by last update, newest first.
`search` matches the title or content, case-insensitive.

`GET /health` returns `{ status: "ok" }` for uptime checks.

## Deploying to Render

1. **New → Web Service**, connect this repository.
2. Runtime **Node**, build command `npm install`, start command `npm start`.
3. Add environment variables `MONGO_URL` and `NODE_ENV=production`.
4. In MongoDB Atlas, allow network access from Render (`0.0.0.0/0` on the free plan).

## Project structure

```
src/
  server.js          # connects to MongoDB and starts the server
  app.js             # Express app, middleware and routes
  constants/         # tags and token lifetimes
  controllers/       # request handlers
  db/                # MongoDB connection
  middleware/        # authentication, 404 and error handling
  models/            # User, Session, Note
  routes/            # route definitions
  services/          # session and cookie helpers
  utils/
  validations/       # request validation (celebrate / Joi)
```
