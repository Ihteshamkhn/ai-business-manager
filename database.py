"""SQLite database layer - loads CSV data into tables and provides query helpers."""

import os
import sqlite3

import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_PATH = os.path.join(BASE_DIR, "business.db")

CSV_TABLE_MAP = {
    "sales.csv": "sales",
    "inventory.csv": "inventory",
    "expenses.csv": "expenses",
    "customers.csv": "customers",
}


def get_connection() -> sqlite3.Connection:
    """Return a connection to the SQLite database."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(force: bool = False) -> None:
    """Create the database from CSV files if it doesn't exist (or force rebuild)."""
    if force and os.path.exists(DB_PATH):
        os.remove(DB_PATH)

    if os.path.exists(DB_PATH):
        return

    conn = get_connection()
    try:
        for csv_file, table in CSV_TABLE_MAP.items():
            path = os.path.join(DATA_DIR, csv_file)
            if not os.path.exists(path):
                continue
            df = pd.read_csv(path)
            df.to_sql(table, conn, if_exists="replace", index=False)
        conn.commit()
    finally:
        conn.close()


def query_df(sql: str, params: tuple = ()) -> pd.DataFrame:
    """Run a SQL query and return a DataFrame."""
    init_db()
    conn = get_connection()
    try:
        return pd.read_sql_query(sql, conn, params=params)
    finally:
        conn.close()


def query_scalar(sql: str, params: tuple = ()) -> float:
    """Run a SQL query returning a single scalar value."""
    df = query_df(sql, params)
    if df.empty:
        return 0.0
    return float(df.iloc[0, 0])


if __name__ == "__main__":
    init_db(force=True)
    print("Database initialized at", DB_PATH)
    print(query_df("SELECT COUNT(*) AS n FROM sales"))
