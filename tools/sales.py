"""Sales-related tool functions used by the sales agent."""

import pandas as pd

import database as db


def total_revenue() -> float:
    """Total revenue across all sales."""
    return db.query_scalar("SELECT COALESCE(SUM(total_amount), 0) FROM sales")


def revenue_by_product() -> "pd.DataFrame":
    """Revenue grouped by product, highest first."""
    return db.query_df(
        """
        SELECT product_name, SUM(quantity) AS units_sold,
               SUM(total_amount) AS revenue
        FROM sales
        GROUP BY product_name
        ORDER BY revenue DESC
        """
    )


def monthly_revenue() -> "pd.DataFrame":
    """Revenue grouped by month."""
    return db.query_df(
        """
        SELECT strftime('%Y-%m', sale_date) AS month,
               SUM(total_amount) AS revenue
        FROM sales
        GROUP BY month
        ORDER BY month
        """
    )


def top_customers(n: int = 5) -> "pd.DataFrame":
    """Top n customers by spend."""
    return db.query_df(
        f"""
        SELECT customer_id, customer_name,
               SUM(total_amount) AS total_spent
        FROM sales
        GROUP BY customer_id, customer_name
        ORDER BY total_spent DESC
        LIMIT {int(n)}
        """
    )


def average_order_value() -> float:
    """Average order value."""
    return db.query_scalar("SELECT COALESCE(AVG(total_amount), 0) FROM sales")


def sales_summary() -> str:
    """Human-readable summary of key sales metrics."""
    rev = total_revenue()
    aov = average_order_value()
    by_prod = revenue_by_product()
    best = by_prod.iloc[0] if not by_prod.empty else None
    lines = [
        f"Total revenue: ${rev:,.2f}",
        f"Average order value: ${aov:,.2f}",
    ]
    if best is not None:
        lines.append(
            f"Best-selling product: {best['product_name']} "
            f"(${best['revenue']:,.2f} from {best['units_sold']} units)"
        )
    return "\n".join(lines)


TOOLS = [total_revenue, revenue_by_product, monthly_revenue, top_customers, average_order_value]
