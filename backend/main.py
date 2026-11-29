from fastapi import FastAPI,HTTPException 
from fastapi.middleware.cors import CORSMiddleware

from database import test_db_connection


app = FastAPI(
    title="PigScream Ice Cream API"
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