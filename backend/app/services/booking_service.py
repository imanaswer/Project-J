import uuid
from typing import List, Optional
from app.schemas.schemas import BookingCreate, BookingOut

_DB: dict[str, dict] = {}

def create_booking(data: BookingCreate) -> BookingOut:
    nid = str(uuid.uuid4())
    rec = {"id": nid, "status": "confirmed", **data.model_dump()}
    _DB[nid] = rec
    return BookingOut(**rec)

def list_bookings(skip: int = 0, limit: int = 20) -> List[BookingOut]:
    return [BookingOut(**b) for b in list(_DB.values())[skip:skip+limit]]

def get_booking(bid: str) -> Optional[BookingOut]:
    b = _DB.get(bid)
    return BookingOut(**b) if b else None

def cancel_booking(bid: str) -> Optional[BookingOut]:
    if bid not in _DB:
        return None
    _DB[bid]["status"] = "cancelled"
    return BookingOut(**_DB[bid])
