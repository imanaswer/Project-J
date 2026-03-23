# CLAUDE.md — GameOn Design System & Build Rules

> Drop this file in the project root. Claude reads it automatically on every session.

---

## 🏗️ Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS v3 |
| Icons | `lucide-react` — **only** this library |
| Fonts | `Inter` (body), `Poppins` (headings) — loaded via Google Fonts in `globals.css` |
| Backend | FastAPI, Python 3.11+, Pydantic v2 |
| State | React `useState` / `useEffect` (no external state library) |

---

## 🎨 Design Tokens — Use These Exact Values

### Colors (Tailwind class → hex)
| Tailwind Class | Hex | Usage |
|---|---|---|
| `bg-red-primary` / `text-red-primary` | `#B11226` | Primary CTA, active states, accents |
| `bg-red-hover` | `#7A0C1A` | Hover state for red buttons |
| `bg-black-base` | `#121212` | Page background |
| `bg-grey-surface` | `#1E1E1E` | Card / section background |
| `bg-grey-border` / `border-grey-border` | `#2A2A2A` | All borders |
| `text-grey-muted` | `#9AA0A6` | Secondary text, placeholders |
| `text-white-primary` | `#F5F5F5` | Primary text |

### Typography
```
Headings → font-heading (Poppins)
  H1: text-[56px] font-bold
  H2: text-[36px] font-semibold
  H3: text-[24px] font-semibold

Body → font-sans (Inter)
  Base: text-base (16px) font-normal
  Caption: text-sm (14px)
  Small: text-xs (12px)
```

### Spacing — 8px grid
`p-2=8px  p-4=16px  p-6=24px  p-8=32px  p-12=48px  p-16=64px  p-24=96px`

### Border Radius
- Cards: `rounded-card` → `16px`
- Buttons: `rounded-button` → `10px`
- Pills/tags: `rounded-full` → `999px`

---

## 🧩 Component Patterns

### Button
```tsx
// File: src/components/ui/Button.tsx
// Three variants only:
<Button variant="primary">   // red bg, white text
<Button variant="secondary"> // transparent, grey border
<Button variant="white">     // white bg, red text (on red backgrounds)

// Sizes: "sm" | "md" | "lg"
// ALWAYS wrap in <Link> for navigation — never use onClick for routing
```

### Cards
```tsx
// Session card hover: shadow-[0_25px_50px_rgba(177,18,38,0.2)] + -translate-y-2 + border-red-primary
// Event card hover:   shadow-[0_25px_50px_rgba(177,18,38,0.2)] + -translate-y-1 + border-red-primary
// Both start with: border-2 border-transparent
```

### Sections
```tsx
// Standard section padding:  className="py-16 px-20"
// Alternating backgrounds:   bg-black-base / bg-grey-surface/30
// Max width wrapper:          <div className="max-content">  (= max-w-[1440px] mx-auto)
```

---

## 📁 File Structure Rules

```
src/
├── app/                      # Pages (Next.js App Router)
│   ├── page.tsx              # Home
│   ├── sessions/page.tsx     # Sessions list (client component — has filters)
│   ├── events/
│   │   ├── page.tsx          # Events list
│   │   └── [id]/page.tsx     # Event detail
│   ├── about/page.tsx
│   └── signin/page.tsx       # Sign In + Sign Up tabs
├── components/
│   ├── ui/                   # Atoms: Button, SearchBar, SessionCard, EventCard, CategoryTile
│   ├── layout/               # Navbar, Footer
│   └── modals/               # BookingModal
├── data/index.ts             # SESSIONS[] and EVENTS[] seed arrays
└── types/index.ts            # Shared TypeScript types
```

---

## ⚙️ Rules for Every File

1. **`'use client'`** — required at top of any file using `useState`, `useEffect`, `useRouter`, `usePathname`
2. **Server components** — pages that only read data (no hooks) stay as `async` server components
3. **Images** — always use `next/image` `<Image>` with `fill` or explicit `width`/`height`
4. **Links** — always use `next/link` `<Link>`. Never `<a href>` for internal routes
5. **No bare `<button>` for navigation** — wrap `<Button>` in `<Link>` instead
6. **Icons** — import only from `lucide-react`, e.g. `import { MapPin } from 'lucide-react'`
7. **No inline styles** — use Tailwind classes only

---

## ➕ Adding a New Page (checklist)

- [ ] Create `src/app/your-route/page.tsx`
- [ ] Export a default React component
- [ ] Add `export const metadata` for SEO (server components only)
- [ ] Add nav link to `src/components/layout/Navbar.tsx` → `NAV_LINKS` array
- [ ] If page needs data: add fetch in the same file (server) OR use `useApi` hook (client)

## ➕ Adding a New API Endpoint (checklist)

- [ ] Add schema(s) to `backend/app/schemas/schemas.py`
- [ ] Create `backend/app/services/your_service.py` with CRUD functions
- [ ] Create `backend/app/api/v1/endpoints/your_resource.py` with `router = APIRouter()`
- [ ] Register in `backend/app/api/v1/router.py` — two lines (import + include_router)

---

## 🔘 All Wired Routes

| UI Element | Route / Action |
|---|---|
| Logo | `/` |
| Navbar: Explore | `/sessions` |
| Navbar: Events | `/events` |
| Navbar: About | `/about` |
| Navbar: Sign In | `/signin` |
| Hero: Explore Sessions | `/sessions` |
| Hero: View Events | `/events` |
| Search bar submit | `/sessions?q=...&location=...` |
| Category tiles | `/sessions` or `/events` |
| Session Card: Book Now | Opens `<BookingModal>` (3 steps: form → confirm → success) |
| Event Card: View Details | `/events/:id` |
| Event Detail: Register | `/signin` |
| Curation: Explore All | `/sessions` |
| CTA: Sign Up Now | `/signin` |
| Sign In / Sign Up | Validates → spinner → success → redirect `/sessions` |

---

## 🚀 Run Commands

```bash
# Backend
cd backend && uvicorn app.main:app --reload --port 8000
# API docs: http://localhost:8000/docs

# Frontend
cd frontend && npm run dev
# App: http://localhost:3000

# Tests
cd backend && pytest tests/ -v
```

---

## 🏭 Production Checklist

- [ ] `SECRET_KEY` → `openssl rand -hex 32` in `backend/.env`
- [ ] `DEBUG=false` in `backend/.env`
- [ ] `CORS_ORIGINS` → your real domain
- [ ] `NEXT_PUBLIC_API_URL` → your API domain in hosting env vars
- [ ] `npm run build` → zero TypeScript errors
- [ ] Replace in-memory stores → PostgreSQL (`DATABASE_URL` in `.env`)
