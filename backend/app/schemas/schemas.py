from pydantic import BaseModel, Field
from typing import Literal, Optional

# ── Sessions ──────────────────────────────────────────────────────────────────
LevelType   = Literal["Beginner", "Intermediate", "Advanced", "All Levels", "Pro"]
SettingType = Literal["Indoor", "Outdoor"]

class SessionBase(BaseModel):
    title: str;  sport: str;  location: str;  time: str;  coach: str
    skillLevel: LevelType;  environment: SettingType
    price: str;  priceNum: float = Field(gt=0)
    verified: bool = False;  image: str = ""

class SessionCreate(SessionBase): pass
class SessionUpdate(BaseModel):
    title: Optional[str] = None;  sport: Optional[str] = None
    location: Optional[str] = None;  time: Optional[str] = None
    coach: Optional[str] = None;  skillLevel: Optional[LevelType] = None
    environment: Optional[SettingType] = None;  price: Optional[str] = None
    priceNum: Optional[float] = None;  verified: Optional[bool] = None
    image: Optional[str] = None
class SessionOut(SessionBase):
    id: str
    model_config = {"from_attributes": True}

# ── Events ────────────────────────────────────────────────────────────────────
EventType = Literal["Marathon", "Cycling", "Tournament", "Championship"]

class EventBase(BaseModel):
    title: str;  image: str = "";  date: str;  countdown: str
    daysAway: int = Field(ge=0);  category: EventType
    description: Optional[str] = None;  location: Optional[str] = None
    participants: Optional[int] = None

class EventCreate(EventBase): pass
class EventUpdate(BaseModel):
    title: Optional[str] = None;  date: Optional[str] = None
    countdown: Optional[str] = None;  daysAway: Optional[int] = None
    category: Optional[EventType] = None
class EventOut(EventBase):
    id: str
    model_config = {"from_attributes": True}

# ── Booking ───────────────────────────────────────────────────────────────────
class BookingCreate(BaseModel):
    sessionId: str;  name: str;  email: str
    phone: Optional[str] = None;  date: str;  notes: Optional[str] = None

class BookingOut(BookingCreate):
    id: str;  status: str = "confirmed"
    model_config = {"from_attributes": True}
