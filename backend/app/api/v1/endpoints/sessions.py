from typing import List, Optional
from fastapi import APIRouter, HTTPException, status, Query, Depends
from app.schemas.schemas import SessionCreate, SessionUpdate, SessionOut
from app.services import session_service
from app.core.deps import Pagination

router = APIRouter()

@router.get("/", response_model=List[SessionOut])
async def list_sessions(
    sport:  Optional[str] = Query(None),
    level:  Optional[str] = Query(None),
    paging: Pagination    = Depends(),
):
    return session_service.list_sessions(sport=sport, level=level, skip=paging.skip, limit=paging.limit)

@router.get("/{session_id}", response_model=SessionOut)
async def get_session(session_id: str):
    s = session_service.get_session(session_id)
    if not s:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    return s

@router.post("/", response_model=SessionOut, status_code=status.HTTP_201_CREATED)
async def create_session(data: SessionCreate):
    return session_service.create_session(data)

@router.patch("/{session_id}", response_model=SessionOut)
async def update_session(session_id: str, data: SessionUpdate):
    s = session_service.update_session(session_id, data)
    if not s:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    return s

@router.delete("/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_session(session_id: str):
    if not session_service.delete_session(session_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
