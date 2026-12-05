from fastapi import FastAPI,HTTPException 
from fastapi.middleware.cors import CORSMiddleware
from typing import Annotated

from pydantic import BaseModel, EmailStr, Field, StringConstraints
from sqlalchemy.exc import SQLAlchemyError

from database import test_db_connection
from auth import register_customer



# ==========================================
# Customer Registration Request
# ==========================================

class CustomerRegistration(BaseModel):
    """
    Defines the information React must send when a customer signs up.
    FastAPI automatically validates these fields before registration.
    """

    # Trim spaces BEFORE checking length, so a name of only spaces is rejected.
    customer_name: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=50)
    ]
    # Match the 150-character limit of customer_info.email in PostgreSQL.
    email: Annotated[EmailStr, Field(max_length=150)]
    password: str = Field(min_length=8, max_length=128)



app = FastAPI(
    title="PigScream Ice Cream API"
)

# ==========================================
# Customer Registration Endpoint
# ==========================================

@app.post("/api/auth/register", status_code=201)
def register_new_customer(customer: CustomerRegistration):
    """
    Receive signup information from React and create a customer account.
    """

    try:
        # Pass the validated signup information to auth.py.
        new_customer = register_customer(
            customer_name=customer.customer_name,
            email=str(customer.email),
            password=customer.password
        )

        # A None result means the email is already registered.
        if new_customer is None:
            raise HTTPException(
                status_code=409,
                detail="This email is already registered."
            )

        # Return safe customer information, never the password or its hash.
        return {
            "message": "Account created successfully!",
            "customer": new_customer
        }

    except HTTPException:
        # Preserve intentional HTTP errors, such as duplicate email.
        raise

    except SQLAlchemyError:
        # Do not expose database details to the customer.
        raise HTTPException(
            status_code=503,
            detail="Registration is temporarily unavailable. Please try again."
        )

    

@app.get("/health")
def health_check():
    return {"status": "ok"}


#database connection
@app.get("/db-health")
def database_health_check():
    is_connected = test_db_connection()

    if is_connected:
        return {
            "status": "connected",
            "database": "PostgreSQL",
            "message": "Database connection successful!"
        }

    raise HTTPException(
        status_code=503,
        detail="Database connection failed"
    )


# Allow the React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Temporary endpoint to test React-to-FastAPI communication
@app.get("/api/message")
def get_api_message():
    return {
        "message": "Hello from PigScream FastAPI backend!"
    }


# ==========================================
# Serve the built React site (production only)
# ==========================================
# When frontend/dist exists (after `npm run build`), FastAPI serves the website
# itself, so one server hosts both the site and the /api routes.
# This block must stay LAST so the API routes above take priority.

from pathlib import Path

from fastapi.staticfiles import StaticFiles

FRONTEND_DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"

if FRONTEND_DIST.is_dir():
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")
