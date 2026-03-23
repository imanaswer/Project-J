import uuid
from typing import List, Optional
from app.schemas.schemas import EventCreate, EventUpdate, EventOut

_DB: dict[str, dict] = {
  "1": dict(id="1", title="NYC Spring Marathon", image="https://images.unsplash.com/photo-1765914448171-bcbb56e0a7d0?w=800", date="Apr 15, 2026", countdown="23 days away", daysAway=23, category="Marathon", description="Join thousands of runners in the iconic NYC Spring Marathon. A certified 26.2-mile course through all five boroughs.", location="Central Park, New York", participants=12000),
  "2": dict(id="2", title="Coast to Coast Cycling Race", image="https://images.unsplash.com/photo-1753516231269-2a676b28f6fc?w=800", date="May 2, 2026", countdown="40 days away", daysAway=40, category="Cycling", description="A stunning multi-day cycling race from the Atlantic to the Pacific.", location="New York to Los Angeles", participants=450),
  "3": dict(id="3", title="Summer Basketball Tournament", image="https://images.unsplash.com/photo-1764050359179-517599dab87b?w=800", date="Jun 10, 2026", countdown="79 days away", daysAway=79, category="Tournament", description="Elite 3-on-3 and 5-on-5 basketball tournament with teams from across the country.", location="Madison Square Garden, NYC", participants=640),
  "4": dict(id="4", title="Track & Field Championship", image="https://images.unsplash.com/photo-1691675996849-78a298efe96a?w=800", date="Jul 5, 2026", countdown="104 days away", daysAway=104, category="Championship", description="The premier track and field championship featuring sprints, jumps, throws and long-distance events.", location="Olympic Stadium, Chicago", participants=890),
}

def list_events(skip: int = 0, limit: int = 20) -> List[EventOut]:
    return [EventOut(**e) for e in list(_DB.values())[skip:skip+limit]]

def get_event(eid: str) -> Optional[EventOut]:
    e = _DB.get(eid); return EventOut(**e) if e else None

def create_event(data: EventCreate) -> EventOut:
    nid = str(uuid.uuid4()); rec = {"id": nid, **data.model_dump()}; _DB[nid] = rec; return EventOut(**rec)

def update_event(eid: str, data: EventUpdate) -> Optional[EventOut]:
    if eid not in _DB: return None
    _DB[eid].update(data.model_dump(exclude_unset=True)); return EventOut(**_DB[eid])

def delete_event(eid: str) -> bool:
    if eid not in _DB: return False
    del _DB[eid]; return True
