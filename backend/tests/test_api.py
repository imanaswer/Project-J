"""
Run:  cd backend && pytest tests/ -v
"""
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


# ── Sessions ──────────────────────────────────────────────────────────────────
def test_list_sessions():
    r = client.get("/api/v1/sessions/")
    assert r.status_code == 200
    assert len(r.json()) >= 6


def test_get_session():
    r = client.get("/api/v1/sessions/1")
    assert r.status_code == 200
    assert r.json()["id"] == "1"
    assert r.json()["title"] == "Basketball Skills Training"


def test_session_not_found():
    assert client.get("/api/v1/sessions/nope").status_code == 404


def test_filter_sessions_by_sport():
    r = client.get("/api/v1/sessions/?sport=Tennis")
    assert r.status_code == 200
    for s in r.json():
        assert s["sport"] == "Tennis"


def test_create_update_delete_session():
    payload = dict(
        title="Test Run Club", sport="Running", location="Test Park",
        time="Daily - 7:00 AM", coach="Coach Test", skillLevel="Beginner",
        environment="Outdoor", price="$20/session", priceNum=20.0,
        verified=False, image=""
    )
    create = client.post("/api/v1/sessions/", json=payload)
    assert create.status_code == 201
    sid = create.json()["id"]

    patch = client.patch(f"/api/v1/sessions/{sid}", json={"priceNum": 25.0})
    assert patch.status_code == 200
    assert patch.json()["priceNum"] == 25.0

    assert client.delete(f"/api/v1/sessions/{sid}").status_code == 204
    assert client.get(f"/api/v1/sessions/{sid}").status_code == 404


# ── Events ────────────────────────────────────────────────────────────────────
def test_list_events():
    r = client.get("/api/v1/events/")
    assert r.status_code == 200
    assert len(r.json()) >= 4


def test_get_event():
    r = client.get("/api/v1/events/1")
    assert r.status_code == 200
    assert r.json()["title"] == "NYC Spring Marathon"


def test_event_not_found():
    assert client.get("/api/v1/events/nope").status_code == 404


# ── Bookings ──────────────────────────────────────────────────────────────────
def test_create_and_get_booking():
    payload = dict(
        sessionId="1", name="Jane Doe", email="jane@example.com",
        phone="+1 555 000 0000", date="2026-05-10", notes="No notes"
    )
    create = client.post("/api/v1/bookings/", json=payload)
    assert create.status_code == 201
    bid = create.json()["id"]
    assert create.json()["status"] == "confirmed"

    get = client.get(f"/api/v1/bookings/{bid}")
    assert get.status_code == 200
    assert get.json()["name"] == "Jane Doe"

    cancel = client.patch(f"/api/v1/bookings/{bid}/cancel")
    assert cancel.status_code == 200
    assert cancel.json()["status"] == "cancelled"
