# Pig Scream Ice Cream – Backend Setup and PostgreSQL Database Connection

## 1. Overview

This document explains the initial backend setup for the Pig Scream Ice Cream project, including the Python environment, backend dependencies, FastAPI application, PostgreSQL database setup, and database connectivity testing.

### Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | Framework for building backend APIs |
| Uvicorn | Server used to run the FastAPI application |
| PostgreSQL | Relational database |
| SQLAlchemy | Python SQL toolkit used to manage database connections |
| Psycopg | PostgreSQL adapter used by Python |
| python-dotenv | Loads environment variables from the `.env` file |
| Git | Version control and collaboration |

### Project Structure

The relevant project structure is:

```text
PigScreamIceCream/
│
├── backend/
│   ├── pigenv/
│   ├── .env
│   ├── database.py
│   ├── main.py
│   └── requirements.txt
│
├── database/
│   └── schema.sql
│
├── docs/
│
└── frontend/
```

---

## 2. Navigate to the Project Directory

The project was cloned from the team's GitHub repository and opened in Visual Studio Code.

**GitHub repository:**

https://github.com/jk377y/PigScreamIceCream.git

Open PowerShell and navigate to the project directory:

```powershell
cd "C:\Users\harsh\Documents\Pigscream project\PigScreamIceCream"
```

**Description:** Changes the current working directory to the Pig Scream Ice Cream project folder.

Navigate into the backend directory:

```powershell
cd .\backend\
```

**Description:** Moves into the backend folder, where the Python application and its dependencies are maintained.

---

## 3. Create the Python Virtual Environment

A Python virtual environment was created to isolate the backend dependencies from the computer's global Python installation.

Create the virtual environment:

```powershell
python -m venv pigenv
```

**Description:** Creates an isolated Python environment named `pigenv` inside the backend directory.

Activate the virtual environment in PowerShell:

```powershell
.\pigenv\Scripts\Activate.ps1
```

**Description:** Activates the virtual environment so Python commands and installed packages use the project's isolated environment.

After activation, the terminal displays:

```text
(pigenv) PS C:\Users\harsh\Documents\Pigscream project\PigScreamIceCream\backend>
```

The `(pigenv)` prefix confirms that the virtual environment is active.

**Note:** Git Bash uses a different activation command:

```bash
source pigenv/Scripts/activate
```

Both commands activate the same virtual environment. There is no need to create a separate environment for each terminal.

---

## 4. Configure Backend Dependencies

The `requirements.txt` file was created to maintain a list of Python packages required by the backend.

The initial dependencies were:

```text
# FastAPI - Backend API framework
fastapi

# Uvicorn - ASGI server for running FastAPI
uvicorn[standard]

# SQLAlchemy - Python SQL toolkit and ORM used to manage PostgreSQL database connections and execute SQL queries
sqlalchemy

# Psycopg - PostgreSQL database adapter used by SQLAlchemy to communicate with PostgreSQL
psycopg[binary]

# Python-dotenv - Loads environment variables from the .env file, including the database connection URL
python-dotenv
```

Install the dependencies:

```powershell
python -m pip install -r .\requirements.txt
```

**Description:** Reads `requirements.txt` and installs all listed Python packages into the active virtual environment.

The dependencies serve the following purposes:

- `fastapi`: Creates backend API endpoints.
- `uvicorn[standard]`: Runs the FastAPI application.
- `sqlalchemy`: Manages database connections and SQL execution.
- `psycopg[binary]`: Allows Python to communicate with PostgreSQL.
- `python-dotenv`: Loads database configuration from the `.env` file.

---

## 5. Create the Initial FastAPI Application

The `main.py` file contains the FastAPI application.

The initial application included a health-check endpoint:

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health_check():
    return {"status": "ok"}
```

### Explanation

- `FastAPI()`: Creates the FastAPI application.
- `@app.get("/health")`: Defines a GET endpoint at `/health`.
- `health_check()`: Returns a simple JSON response to confirm that the backend is running.

Start the backend server:

```powershell
python -m uvicorn main:app --reload
```

**Description:** Starts the FastAPI application using Uvicorn, with automatic reloading when backend files change.

The terminal displays:

```text
Uvicorn running on http://127.0.0.1:8000
```

Open the following URL in a browser:

```text
http://127.0.0.1:8000/health
```

Expected response:

```json
{
    "status": "ok"
}
```

This confirms that the FastAPI application is running successfully.

---

## 6. Configure PostgreSQL Database

The project uses PostgreSQL as its relational database.

The database schema was provided in:

```text
database/schema.sql
```

The SQL script defines the database and its tables.

### Database name

```text
pigs_scream_ice_cream
```

### Tables created

| Table | Purpose |
|---|---|
| customer_info | Stores customer account information |
| categories | Stores ice cream categories |
| flavors | Stores ice cream flavor information |
| orders | Stores customer orders |
| order_items | Stores individual items associated with orders |

The `customer_info` table contains:

| Column | Description |
|---|---|
| customer_id | Automatically generated customer ID and primary key |
| customer_name | Customer's name |
| email | Customer's email address |
| password_hash | Stores the customer's password hash |
| registration_date | Stores the customer's registration date |

The schema also defines primary keys, foreign keys, unique constraints, indexes, and default values.

### Execute the database schema

The SQL script was executed from the parent project directory using PowerShell:

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -U postgres -d postgres -v ON_ERROR_STOP=1 -f backend/database/schema.sql
```

**Description:** Opens a PostgreSQL command-line session and executes the schema SQL file, stopping if an SQL error occurs.

Important options:

| Option | Description |
|---|---|
| `-h localhost` | Connects to PostgreSQL running on the local computer |
| `-U postgres` | Connects using the PostgreSQL user named `postgres` |
| `-d postgres` | Initially connects to the administrative `postgres` database |
| `-v ON_ERROR_STOP=1` | Stops script execution when an error occurs |
| `-f` | Specifies the SQL file to execute |

**Important database note:** The schema script contains PostgreSQL `\connect` commands. It first connects to `postgres`, then drops and recreates `pigs_scream_ice_cream`, and finally switches into the newly created project database before creating the tables.

**Warning:** The schema script contains `DROP DATABASE IF EXISTS`. Running it again can delete existing project data. It should not be rerun casually after data has been added.

---

## 7. Configure the Database Connection Using `.env`

The `.env` file was created inside the backend folder to store database connection configuration.

File location:

```text
backend/.env
```

Each team member must add a `JWT_SECRET_KEY` value in their `backend/.env` in order to work with the database locally. This is not saved on GitHub, so will not be copied during a `clone` or `pull`.

```
# Secret Key for JWT
JWT_SECRET_KEY= thisIsTheValueOfMyJwtKey
```

Database connection URL:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/pigs_scream_ice_cream
```

Replace `YOUR_PASSWORD` with the actual PostgreSQL password.

### Understanding the connection URL

| Component | Meaning |
|---|---|
| `postgresql+psycopg` | PostgreSQL database using the Psycopg driver |
| `postgres` | PostgreSQL username |
| `YOUR_PASSWORD` | PostgreSQL user's password |
| `localhost` | Database server address |
| `5432` | Default PostgreSQL port |
| `pigs_scream_ice_cream` | Project database name |

**Description:** The connection URL tells the backend which PostgreSQL server, user, password, and database to connect to.

Security considerations:

- Do not commit `.env` to GitHub.
- Keep database credentials private.
- Use `.env.example` with placeholder values if the team needs a sample configuration file.

---

## 8. Create the Database Connection in `database.py`

The `database.py` file manages the connection between the Python backend and PostgreSQL.

Current implementation:

```python
import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.exc import SQLAlchemyError

# Load the .env file from the backend folder
load_dotenv(Path(__file__).with_name(".env"))

# Read the database connection string
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is missing from .env")

# Create the database engine
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

# Test the database connection
def test_db_connection():
    try:
        with engine.connect() as connection:
            result = connection.execute(text("SELECT 1"))

            print("Database connection successful!")
            print("Test result:", result.scalar())

            return True

    except SQLAlchemyError as error:
        print("Database connection failed:", error)
        return False
```

### Explanation of the code

| Code | Purpose |
|---|---|
| `import os` | Allows Python to read environment variables |
| `Path` | Helps locate the `.env` file |
| `load_dotenv()` | Loads environment variables from `.env` |
| `os.getenv("DATABASE_URL")` | Retrieves the PostgreSQL connection URL |
| `create_engine()` | Creates the SQLAlchemy database engine |
| `pool_pre_ping=True` | Checks pooled connections before using them |
| `engine.connect()` | Opens a database connection |
| `text("SELECT 1")` | Executes a simple SQL test query |
| `result.scalar()` | Retrieves the query's single returned value |
| `SQLAlchemyError` | Handles database-related errors |

### Why use `SELECT 1`?

`SELECT 1` is a simple SQL query that checks whether PostgreSQL can receive and execute a query.

If successful, it returns:

```text
1
```

This verifies that the backend can communicate with the database.

---

## 9. Add a Database Health Endpoint to FastAPI

The `/db-health` endpoint was added to `main.py` to test the database connection through FastAPI.

Relevant code:

```python
from fastapi import FastAPI, HTTPException

from database import test_db_connection

app = FastAPI(
    title="PigScream Ice Cream API"
)

@app.get("/health")
def health_check():
    return {"status": "ok"}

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
```

### Explanation

- `HTTPException`: Allows FastAPI to return an HTTP error when the database is unavailable.
- `test_db_connection()`: Calls the database connection test from `database.py`.
- If the connection succeeds, FastAPI returns a successful JSON response.
- If the connection fails, FastAPI returns HTTP status code `503 Service Unavailable`.

### Other backend configuration

The application also includes CORS middleware to allow the React frontend development server to communicate with FastAPI.

Allowed origins:

```python
allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]
```

CORS allows browser requests from the specified frontend origins to access the backend API.

A temporary API endpoint was also added to test backend communication:

```python
@app.get("/api/message")
def get_api_message():
    return {
        "message": "Hello from PigScream FastAPI backend!"
    }
```

---

## 10. Verify the PostgreSQL Database and Tables

After the database was created, the PostgreSQL command-line tool was used to inspect the database.

### Command 1: List database tables

```powershell
psql -h localhost -U postgres -d pigs_scream_ice_cream -c "\dt public.*"
```

**Description:** Lists all tables in the `public` schema of the project database.

Expected tables:

```text
categories
customer_info
flavors
order_items
orders
```

### Command 2: Inspect the customer table

```powershell
psql -h localhost -U postgres -d pigs_scream_ice_cream -c "\d public.customer_info"
```

**Description:** Displays the structure of the `customer_info` table, including its columns, data types, constraints, defaults, and indexes.

This confirmed that the customer table was available and ready for future authentication development.

---

## 11. Test the FastAPI-to-PostgreSQL Connection

Make sure the Python virtual environment is activated and that the terminal is in the `backend` directory.

Start FastAPI:

```powershell
python -m uvicorn main:app --reload
```

Open the database health endpoint:

```text
http://127.0.0.1:8000/db-health
```

### Initial connection issue

The first connection attempt returned:

```json
{
    "detail": "Database connection failed"
}
```

The Uvicorn terminal showed:

```text
FATAL: database "pigscream_db" does not exist
```

### Cause

The `.env` file still contained the old database name:

```text
pigscream_db
```

However, the actual project database was:

```text
pigs_scream_ice_cream
```

### Resolution

The `DATABASE_URL` in `backend/.env` was updated to use the correct database name:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/pigs_scream_ice_cream
```

The `.env` file was saved, and the FastAPI server was restarted so that it would load the updated configuration.

### Final successful response

The `/db-health` endpoint then returned:

```json
{
    "status": "connected",
    "database": "PostgreSQL",
    "message": "Database connection successful!"
}
```

**Result:** The FastAPI backend successfully connected to the PostgreSQL database and executed the test query.

---

## 12. Current Status and Next Steps

### Completed

- [x] Project repository cloned and opened in VS Code.
- [x] Backend directory configured.
- [x] Python virtual environment created and activated.
- [x] Backend dependencies installed.
- [x] FastAPI application created.
- [x] `/health` endpoint tested successfully.
- [x] PostgreSQL database created using the team's SQL schema.
- [x] Database tables verified.
- [x] `.env` configured with the correct PostgreSQL connection URL.
- [x] SQLAlchemy database engine configured.
- [x] `/db-health` endpoint tested successfully.
- [x] FastAPI-to-PostgreSQL connectivity confirmed.

### Planned next steps

1. Install authentication dependencies for secure password hashing and JWT tokens.
2. Implement password hashing and verification using Argon2.
3. Create the customer registration endpoint.
4. Create the customer login endpoint.
5. Generate JWT access tokens after successful login.
6. Create protected backend endpoints to verify authenticated customers.
7. Test the authentication endpoints using FastAPI Swagger UI.
8. Coordinate with the frontend team for React-to-FastAPI authentication integration.
9. Prepare the backend for deployment to AWS EC2.

---

## 13. Final Outcome

The initial backend environment and PostgreSQL database connection have been successfully established.

FastAPI can now communicate with PostgreSQL through SQLAlchemy and Psycopg, and the database health endpoint confirms that the connection is working.

This establishes the foundation for developing customer authentication, product-related APIs, and other backend functionality for the Pig Scream Ice Cream ecommerce platform.