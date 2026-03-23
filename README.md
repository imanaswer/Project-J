# GameOn — Full Stack Sports Platform

**Frontend**: Next.js 14 · TypeScript · Tailwind CSS · Lucide Icons  
**Backend**: FastAPI · Python 3.11+ · Pydantic v2

---

## 🚀 Quick Start

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
- API:  http://localhost:8000
- Docs: http://localhost:8000/docs

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```
- App: http://localhost:3000

---

## 📁 Project Structure

```
gameon/
├── frontend/src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home  /
│   │   ├── sessions/page.tsx   # Sessions list  /sessions
│   │   ├── events/
│   │   │   ├── page.tsx        # Events list    /events
│   │   │   └── [id]/page.tsx   # Event detail   /events/:id
│   │   ├── about/page.tsx      # About          /about
│   │   └── signin/page.tsx     # Sign In/Up     /signin
│   ├── components/
│   │   ├── ui/                 # Button, SearchBar, SessionCard,
│   │   │                       # EventCard, CategoryTile
│   │   ├── layout/             # Navbar, Footer
│   │   └── modals/             # BookingModal (3-step)
│   ├── data/index.ts           # Seed data (mirrors backend)
│   └── types/index.ts          # Shared TypeScript types
│
└── backend/app/
    ├── main.py                 # FastAPI app + CORS
    ├── api/v1/
    │   ├── router.py           # Mounts all endpoint routers
    │   └── endpoints/
    │       ├── sessions.py     # GET/POST/PATCH/DELETE /sessions
    │       ├── events.py       # GET/POST/PATCH/DELETE /events
    │       └── bookings.py     # POST/GET/PATCH /bookings
    ├── schemas/schemas.py      # Pydantic request/response models
    ├── services/               # Business logic + in-memory data
    └── core/                   # Config, dependencies
```

---

## ✅ All Buttons & Links

| Element | Action |
|---|---|
| Logo | → `/` |
| Navbar: Explore | → `/sessions` |
| Navbar: Events | → `/events` |
| Navbar: About | → `/about` |
| Navbar: Sign In | → `/signin` |
| Hero: Explore Sessions | → `/sessions` |
| Hero: View Events | → `/events` |
| Hero: Search | → `/sessions?q=...` |
| Category tiles | → `/sessions` or `/events` |
| Session: Book Now | Opens 3-step booking modal |
| Event: View Details → | → `/events/:id` |
| Event detail: Register | → `/signin` |
| Curation: Explore All | → `/sessions` |
| CTA: Sign Up Now | → `/signin` |
| Sign In/Up form | Validates + shows success state |

---

## ➕ Adding a New Page

1. Create `frontend/src/app/your-route/page.tsx`
2. Add nav link in `frontend/src/components/layout/Navbar.tsx`

## ➕ Adding a New API Resource

1. Create `backend/app/api/v1/endpoints/your_resource.py`
2. Create `backend/app/services/your_resource_service.py`
3. Add schema to `backend/app/schemas/schemas.py`
4. Register in `backend/app/api/v1/router.py` — two lines

## 🧪 Running Tests

```bash
cd backend
pytest tests/ -v
```

## 🏗️ Production Checklist

- [ ] Replace in-memory stores with PostgreSQL (uncomment `DATABASE_URL` in `.env`)
- [ ] Set `SECRET_KEY` to a strong random value (`openssl rand -hex 32`)
- [ ] Set `DEBUG=false` in backend `.env`
- [ ] Add real auth (JWT) — stub is ready in `core/deps.py`
- [ ] Configure `CORS_ORIGINS` to your production domain
- [ ] Add `NEXT_PUBLIC_API_URL` to your hosting provider's env vars
- [ ] Run `npm run build` to verify no TypeScript errors
# Project-J
