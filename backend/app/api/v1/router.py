"""
api/v1/router.py
─────────────────
Add a new resource in 2 steps:
  1. Create  app/api/v1/endpoints/your_resource.py  with router = APIRouter()
  2. Add two lines below (import + include_router)
"""
from fastapi import APIRouter
from app.api.v1.endpoints import sessions, events, bookings

api_router = APIRouter()
api_router.include_router(sessions.router, prefix="/sessions", tags=["Sessions"])
api_router.include_router(events.router,   prefix="/events",   tags=["Events"])
api_router.include_router(bookings.router, prefix="/bookings", tags=["Bookings"])
