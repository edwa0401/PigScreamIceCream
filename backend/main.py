from fastapi import FastAPI,HTTPException 
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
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

    customer_name: str = Field(min_length=1, max_length=50)
    email: EmailStr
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
