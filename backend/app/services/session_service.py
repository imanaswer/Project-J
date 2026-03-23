import uuid
from typing import List, Optional
from app.schemas.schemas import SessionCreate, SessionUpdate, SessionOut

_DB: dict[str, dict] = {
  "1": dict(id="1", title="Basketball Skills Training", sport="Basketball", location="Manhattan Sports Center", time="Mon, Wed, Fri - 6:00 PM", coach="Coach Marcus Johnson", skillLevel="Intermediate", environment="Indoor", price="$45/session", priceNum=45.0, verified=True, image="https://images.unsplash.com/photo-1762025744151-4bd3b166b271?w=800"),
  "2": dict(id="2", title="Tennis Elite Coaching", sport="Tennis", location="Central Park Tennis Courts", time="Tue, Thu - 4:00 PM", coach="Coach Sarah Williams", skillLevel="Advanced", environment="Outdoor", price="$65/session", priceNum=65.0, verified=True, image="https://images.unsplash.com/photo-1758346509692-1bf789ac46ff?w=800"),
  "3": dict(id="3", title="Soccer Practice Sessions", sport="Soccer", location="Brooklyn Athletic Field", time="Sat, Sun - 10:00 AM", coach="Coach David Martinez", skillLevel="Beginner", environment="Outdoor", price="$35/session", priceNum=35.0, verified=False, image="https://images.unsplash.com/photo-1603508434829-7c4282d74483?w=800"),
  "4": dict(id="4", title="Swimming Technique Class", sport="Swimming", location="Queens Aquatic Center", time="Daily - 7:00 AM", coach="Coach Emily Chen", skillLevel="All Levels", environment="Indoor", price="$40/session", priceNum=40.0, verified=True, image="https://images.unsplash.com/photo-1768576544627-c0a7149d0c5b?w=800"),
  "5": dict(id="5", title="Yoga & Flexibility", sport="Yoga", location="Downtown Wellness Studio", time="Mon-Fri - 8:00 AM", coach="Coach Lisa Anderson", skillLevel="Beginner", environment="Indoor", price="$30/session", priceNum=30.0, verified=False, image="https://images.unsplash.com/photo-1671581081519-321ab53e0dac?w=800"),
  "6": dict(id="6", title="Boxing Fundamentals", sport="Boxing", location="Urban Fight Club", time="Tue, Thu, Sat - 5:00 PM", coach="Coach Mike Rodriguez", skillLevel="Pro", environment="Indoor", price="$55/session", priceNum=55.0, verified=True, image="https://images.unsplash.com/photo-1570456717698-41ac2f7157bb?w=800"),
}

def list_sessions(sport: Optional[str] = None, level: Optional[str] = None, skip: int = 0, limit: int = 20) -> List[SessionOut]:
    r = list(_DB.values())
    if sport and sport.lower() != "all sports": r = [s for s in r if s["sport"].lower() == sport.lower()]
    if level and level.lower() != "all levels": r = [s for s in r if s["skillLevel"].lower() == level.lower()]
    return [SessionOut(**s) for s in r[skip:skip+limit]]

def get_session(sid: str) -> Optional[SessionOut]:
    s = _DB.get(sid); return SessionOut(**s) if s else None

def create_session(data: SessionCreate) -> SessionOut:
    nid = str(uuid.uuid4()); rec = {"id": nid, **data.model_dump()}; _DB[nid] = rec; return SessionOut(**rec)

def update_session(sid: str, data: SessionUpdate) -> Optional[SessionOut]:
    if sid not in _DB: return None
    _DB[sid].update(data.model_dump(exclude_unset=True)); return SessionOut(**_DB[sid])

def delete_session(sid: str) -> bool:
    if sid not in _DB: return False
    del _DB[sid]; return True
