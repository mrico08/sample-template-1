# Sample: React (Vite) + Laravel API

A minimal two-app project for demoing a Docker setup.

```
backend/   Laravel 12 API (PHP 8.2+, SQLite by default)
frontend/  React 19 + Vite SPA
```

## API endpoints (`backend/routes/api.php`)

| Method | Path              | Description                                      |
| ------ | ----------------- | ------------------------------------------------ |
| GET    | `/api/health`     | App, PHP, Laravel, DB status, container hostname |
| GET    | `/api/tasks`      | List tasks                                       |
| POST   | `/api/tasks`      | Create `{ "title": "..." }`                      |
| GET    | `/api/tasks/{id}` | Show task                                        |
| PATCH  | `/api/tasks/{id}` | Update `{ "title"?, "completed"? }`              |
| DELETE | `/api/tasks/{id}` | Delete task                                      |

## Run with Docker

```bash
docker compose up --build
```

| Service  | URL / port                        | Image                                     |
| -------- | --------------------------------- | ----------------------------------------- |
| frontend | http://localhost:5174             | `frontend/Dockerfile` (nginx, prod build) |
| backend  | http://localhost:8000/api/health  | `backend/Dockerfile` (php:8.2-apache)     |
| db       | `localhost:3308` (laravel/secret) | `mysql:8.4`                               |

On start the backend waits for MySQL, then runs migrations and seeds 5 demo tasks (only if the table is empty).

Host ports are set in the root `.env` (`DB_HOST_PORT`, `BACKEND_HOST_PORT`, `FRONTEND_HOST_PORT`). The defaults avoid 3307 and 5173, which other projects on this server already use. If a port is taken, change it there and run `docker compose up -d --build` again (the frontend build needs the backend port).

Dev mode (Vite hot reload, `frontend/` mounted into the container):

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

Useful demo commands:

```bash
docker compose ps
docker compose logs -f backend
docker compose exec backend php artisan route:list --path=api
docker compose exec db mysql -ularavel -psecret laravel -e "select * from tasks"
docker compose down -v
```

Files: `backend/Dockerfile`, `backend/docker/entrypoint.sh`, `frontend/Dockerfile` (stages: `dev`, `build`, `prod`), `frontend/docker/nginx.conf`, `docker-compose.yml`, `docker-compose.dev.yml`.

## Run locally (no Docker)

Backend:

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --host=0.0.0.0 --port=8000
```

Frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173.

## Notes for the Docker setup

- Frontend reads the API base URL from `VITE_API_URL` (default `http://localhost:8000/api`). It is baked in at build time for `npm run build`, so pass it as a build arg.
- Vite dev server already listens on all interfaces (`server.host: true`, port 5173).
- Backend uses SQLite out of the box. To demo a DB container, set `DB_CONNECTION=mysql` (or `pgsql`) plus `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` in `backend/.env`; `/api/health` shows whether the DB is reachable.
- CORS allows all origins (`backend/config/cors.php`).
- `/api/health` returns the container hostname, handy for showing which container served the request.
<<<<<<< HEAD
"test"
=======
"test" 
password:12345
test
>>>>>>> origin/features/69-test-sample-credential
