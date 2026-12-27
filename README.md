# Assignment 2 — Songs API with Express (Variant 7)
- **Full name:** Medina Alish
- **Group:** SE-2538
- **Last digit of student ID:** 7
- **Variant:** 7 — Songs (`/api/songs`)

## Install and run
```bash
npm install
npm start
npm run dev
```

Server runs on `http://localhost:3000` (or the `PORT` environment variable).

## Endpoints
| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API info |
| `GET` | `/api/songs` | List all (optional `?artist=`) |
| `GET` | `/api/songs/:id` | Get one song |
| `POST` | `/api/songs` | Create song |
| `PUT` | `/api/songs/:id` | Replace song |
| `PATCH` | `/api/songs/:id` | Partial update |
| `DELETE` | `/api/songs/:id` | Delete song (204) |

## Architecture
A request enters `app.js` and passes through `requestId` (sets `req.id` and `X-Request-Id`), `logger` and `express.json()`. It then goes to the info controller or the `songs.routes.js` router mounted at `/api/songs`. The router runs the reusable `validate` middleware for `POST`/`PUT`/`PATCH` (using rules in `songs.model.js`), then calls the controller. The controller reads `req`, calls the model (which handles all `fs/promises` access to `data/songs.json`) and sends the JSON response. Unknown paths hit `notFound` (404) and errors go to the centralized 4-argument `errorHandler` (400 invalid JSON, 500 generic + `requestId`).

## What Express replaced
- Manual routing (`router.js` URL parsing + `:id`) → `express.Router()` and `router.route('/:id')`.
- Manual stream body parsing (`req.on('data')` + `JSON.parse`) → `express.json()`.
- Manual response writing (`res.writeHead` + headers) → `res.status().json()` and `res.set()`.
- Manual 404/405 handling → `notFound` middleware and `.all()` with `Allow` header.
- Manual `try/catch` in server → one centralized 4-argument `errorHandler` middleware.

## AI usage statement
AI tools were used to help understand the assignment requirements, explain Express and MVC concepts, assist with writing parts of the code and help debug issues. I reviewed, tested and verified the final implementation.