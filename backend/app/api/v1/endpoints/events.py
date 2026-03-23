from typing import List
from fastapi import APIRouter, HTTPException, status, Depends
from app.schemas.schemas import EventCreate, EventUpdate, EventOut
from app.services import event_service
from app.core.deps import Pagination

router = APIRouter()

@router.get("/", response_model=List[EventOut])
async def list_events(paging: Pagination = Depends()):
    return event_service.list_events(skip=paging.skip, limit=paging.limit)

@router.get("/{event_id}", response_model=EventOut)
async def get_event(event_id: str):
    e = event_service.get_event(event_id)
    if not e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Event not found")
    return e

@router.post("/", response_model=EventOut, status_code=status.HTTP_201_CREATED)
async def create_event(data: EventCreate):
    return event_service.create_event(data)

@router.patch("/{event_id}", response_model=EventOut)
async def update_event(event_id: str, data: EventUpdate):
    e = event_service.update_event(event_id, data)
    if not e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Event not found")
    return e

@router.delete("/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_event(event_id: str):
    if not event_service.delete_event(event_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Event not found")
