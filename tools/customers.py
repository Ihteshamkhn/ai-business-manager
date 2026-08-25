"""Customer-related tool functions used by the customer analysis."""

import pandas as pd

import database as db


def all_customers() -> "pd.DataFrame":
    """All customers with segment info."""
    return db.query_df(
        """
        SELECT customer_name, email, city, segment, total_spent, num_orders
        FROM customers
        ORDER BY total_spent DESC
        """
    )


def customers_by_segment() -> "pd.DataFrame":
    """Aggregate spend and order counts per segment."""
    return db.query_df(
        """
        SELECT segment, COUNT(*) AS num_customers,
               SUM(total_spent) AS total_revenue,
               AVG(total_spent) AS avg_spend
        FROM customers
        GROUP BY segment
        ORDER BY total_revenue DESC
        """
    )


def top_customers(n: int = 5) -> "pd.DataFrame":
    """Top n customers by lifetime spend."""
    return db.query_df(
        f"""
        SELECT customer_name, segment, total_spent, num_orders
        FROM customers
        ORDER BY total_spent DESC
        LIMIT {int(n)}
        """
    )


def at_risk_customers(min_orders: int = 3) -> "pd.DataFrame":
    """Loyal-by-count but low-spend customers - potential churn or upsell targets."""
    return db.query_df(
        f"""
        SELECT customer_name, segment, num_orders, total_spent
        FROM customers
        WHERE num_orders >= {int(min_orders)}
          AND total_spent < (SELECT AVG(total_spent) FROM customers)
        ORDER BY num_orders DESC
        """
    )


def customers_summary() -> str:
    """Human-readable summary of the customer base."""
    segs = customers_by_segment()
    lines = [f"{len(segs)} customer segments:"]
    for _, row in segs.iterrows():
        lines.append(
            f"  - {row['segment']}: {row['num_customers']} customers, "
            f"${row['total_revenue']:,.2f} revenue (avg ${row['avg_spend']:,.2f})"
        )
    return "\n".join(lines)


TOOLS = [all_customers, customers_by_segment, top_customers, at_risk_customers]
