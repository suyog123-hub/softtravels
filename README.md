# NepalYatra - Tour & Travel
# https://softtours.vercel.app/
A full travel website for a Nepal-based travel company, built with a **React (Vite) frontend** and a **Django REST Framework backend**.
The visual design, color theme, typography and layout follow the BootstrapMade "Tour" travel template
(Bootstrap 5.3) exactly, with the original template stylesheet reused as-is. All content, imagery and
pricing have been localized for Nepal.

## Project structure

```
tours and travel/
├── backend/                  Django + DRF API
│   ├── config/               settings, urls
│   ├── api/                  models, serializers, views, admin, seed command
│   ├── manage.py
│   └── requirements.txt
├── frontend/                 React 19 + Vite
│   ├── public/assets/        images & hero video (served at /assets/...)
│   └── src/
│       ├── assets/css/main.css   template stylesheet (exact theme)
│       ├── components/       Header, Footer, Layout, TourCard, sliders, forms...
│       ├── hooks/useApi.js
│       ├── pages/            one component per route
│       ├── api.js
│       └── App.jsx
├── mirror/                   original demo HTML pages (local reference, git-ignored)
└── README.md
```

## Run the backend

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate   # optional
pip install -r requirements.txt
python3 manage.py migrate
python3 manage.py seed_demo        # loads the demo content
python3 manage.py runserver 127.0.0.1:8001
```

API root: `http://127.0.0.1:8001/api/`

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/`.

> The frontend talks to `http://127.0.0.1:8001/api` by default (see `frontend/src/api.js`).
> Override it with a `VITE_API_URL` environment variable if your backend runs elsewhere.

## Environment variables

Both apps run with sensible development defaults; nothing is required to start.

Backend (`backend/.env`, see `backend/.env.example`, loaded via python-dotenv):

| Variable | Default | Purpose |
| --- | --- | --- |
| `DJANGO_SECRET_KEY` | dev placeholder | Django secret key |
| `DJANGO_DEBUG` | `1` | `0` in production |
| `DJANGO_ALLOWED_HOSTS` | `*` | Comma-separated hosts |
| `DJANGO_CORS_ORIGINS` | localhost:5173/4173 | Allowed frontend origins |

Frontend (`frontend/.env.local`, see `frontend/.env.example`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | `http://127.0.0.1:8001/api` | Backend API base URL |

## Pages (React Router routes)

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/destinations` | Destinations (isotope filters) |
| `/tours` | Tours (featured slider + filters) |
| `/gallery` | Gallery (coverflow slider, isotope grid, lightbox) |
| `/blog` | Blog |
| `/contact` | Contact |
| `/destination-details` | Destination Details |
| `/tour-details` | Tour Details |
| `/booking` | Booking |
| `/testimonials` | Testimonials |
| `/faq` | FAQ |
| `/blog-details` | Blog Details |
| `/terms` | Terms |
| `/privacy` | Privacy |
| `/404` | 404 |

## API endpoints

Read-only catalog endpoints (DRF ViewSets):

- `GET /api/destinations/` · `GET /api/destinations/<slug>/`
- `GET /api/tours/` · `GET /api/tours/<slug>/`
- `GET /api/testimonials/`
- `GET /api/features/`
- `GET /api/stats/`
- `GET /api/gallery/`
- `GET /api/blog/` · `GET /api/blog/<slug>/`
- `GET /api/faqs/`

Write endpoints used by the site's forms:

- `POST /api/bookings/` — hero quick-trip form, booking page and tour-details booking card
- `POST /api/newsletter/` — footer and CTA newsletter forms
- `POST /api/contact/` — contact form and blog comments

Example:

```bash
curl -X POST http://127.0.0.1:8001/api/newsletter/ \
  -H "Content-Type: application/json" -d '{"email":"me@example.com"}'
```

## Admin

The Django admin is available at `http://127.0.0.1:8001/admin/` (create a superuser with
`python3 manage.py createsuperuser`). Every model is registered.

## Publish to GitHub

The repository is initialized with an initial commit and a `.gitignore` that keeps
`node_modules/`, `dist/`, `db.sqlite3`, `.env` files, `__pycache__/` and the local
`mirror/` reference material out of version control.

Create an empty repository on GitHub, then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Or with the GitHub CLI: `gh repo create <repo-name> --public --source=. --push`.

## Credits

- Design based on the free **Tour** travel template by [BootstrapMade](https://bootstrapmade.com/)
  (licensed for reuse with attribution, which is kept in the footer).
- Nepal photography from Wikimedia Commons, stored locally in
  `frontend/public/assets/nepal/` with per-file credits in `frontend/public/assets/nepal/credits.json`.
# ToursandTravel
