"""
Basic API tests for Pig Scream Ice Cream.

Requires: PostgreSQL running with schema.sql + seed.sql loaded,
and backend/.env containing DATABASE_URL and JWT_SECRET_KEY.

Run from the backend folder:
    python -m pytest -v
"""

import sys
import uuid
from pathlib import Path

from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from main import app  # noqa: E402

client = TestClient(app)


def unique_email():
    # A fresh address each run, so tests never collide with old data.
    return f"test-{uuid.uuid4().hex[:8]}@example.com"


def register(name, email, password="Scoop1234"):
    return client.post(
        "/api/auth/register",
        json={"customer_name": name, "email": email, "password": password},
    )


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_database_connection():
    response = client.get("/db-health")
    assert response.status_code == 200
    assert response.json()["status"] == "connected"


def test_register_new_customer():
    email = unique_email()
    response = register("Tester", email)
    assert response.status_code == 201
    customer = response.json()["customer"]
    assert customer["email"] == email
    assert "password" not in customer
    assert "password_hash" not in customer


def test_duplicate_email_is_rejected_regardless_of_case():
    email = unique_email()
    assert register("Tester", email).status_code == 201
    response = register("Tester", email.upper())
    assert response.status_code == 409


def test_short_password_is_rejected():
    response = register("Tester", unique_email(), password="123")
    assert response.status_code == 422


def test_blank_name_is_rejected_as_validation_error():
    response = register("   ", unique_email())
    assert response.status_code == 422


def test_overlong_email_is_rejected_as_validation_error():
    long_email = "a" * 60 + "@" + "b" * 60 + "." + "c" * 40 + ".com"
    response = register("Tester", long_email)
    assert response.status_code == 422
