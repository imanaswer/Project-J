from typing import List
from fastapi import APIRouter, HTTPException, status, Depends
from app.schemas.schemas import BookingCreate, BookingOut
from app.services import booking_service
from app.core.deps import Pagination

router = APIRouter()

@router.post("/", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
async def create_booking(data: BookingCreate):
    return booking_service.create_booking(data)

@router.get("/", response_model=List[BookingOut])
async def list_bookings(paging: Pagination = Depends()):
    return booking_service.list_bookings(skip=paging.skip, limit=paging.limit)

@router.get("/{booking_id}", response_model=BookingOut)
async def get_booking(booking_id: str):
    b = booking_service.get_booking(booking_id)
    if not b:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    return b

@router.patch("/{booking_id}/cancel", response_model=BookingOut)
async def cancel_booking(booking_id: str):
    b = booking_service.cancel_booking(booking_id)
    if not b:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    return b
