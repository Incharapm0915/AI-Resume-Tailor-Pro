"""Add missing columns to users table."""
from database import engine

cols = [
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS full_name VARCHAR;",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash VARCHAR;",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR;",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar VARCHAR;",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false;",
]

with engine.connect() as conn:
    for sql in cols:
        conn.execute(__import__("sqlalchemy").text(sql))
        print(f"OK: {sql}")
    conn.commit()

print("\n✅ Migration complete!")
