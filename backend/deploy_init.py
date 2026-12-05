"""
One-time database setup for a hosted deployment (Render, EC2, etc.).

Runs the table definitions from database/schema.sql and the starter data from
database/seed.sql, skipping the psql-only lines (\\connect, \\set, \\echo) and the
DROP/CREATE DATABASE step, which hosted databases don't allow.

Safe to run on every deploy: if the tables already exist, it does nothing.

    python deploy_init.py
"""

from pathlib import Path

from sqlalchemy import text

from database import engine

DB_DIR = Path(__file__).with_name("database")


def strip_psql_commands(sql: str) -> str:
    return "\n".join(
        line for line in sql.splitlines() if not line.lstrip().startswith("\\")
    )


def main() -> None:
    with engine.connect() as connection:
        exists = connection.execute(
            text("SELECT to_regclass('public.customer_info')")
        ).scalar()

    if exists:
        print("Tables already exist; skipping setup.")
        return

    schema = (DB_DIR / "schema.sql").read_text()
    # Keep only the table definitions between BEGIN; and COMMIT;
    schema_body = schema[schema.index("BEGIN;") + len("BEGIN;"): schema.rindex("COMMIT;")]

    seed = strip_psql_commands((DB_DIR / "seed.sql").read_text())
    # Remove the outer transaction lines; engine.begin() provides the transaction.
    seed_body = seed.replace("BEGIN;", "", 1)
    seed_body = seed_body[: seed_body.rindex("COMMIT;")]

    raw = engine.raw_connection()
    try:
        with raw.cursor() as cursor:
            cursor.execute(schema_body)
            cursor.execute(seed_body)
        raw.commit()
    finally:
        raw.close()

    print("Database tables created and starter data loaded.")


if __name__ == "__main__":
    main()
