"""Finance-related tool functions used by the finance agent."""

import pandas as pd

import database as db


def total_expenses() -> float:
    """Total expenses across all records."""
    return db.query_scalar("SELECT COALESCE(SUM(amount), 0) FROM expenses")


def expenses_by_category() -> "pd.DataFrame":
    """Expenses grouped by category."""
    return db.query_df(
        """
        SELECT category, SUM(amount) AS total
        FROM expenses
        GROUP BY category
        ORDER BY total DESC
        """
    )


def monthly_expenses() -> "pd.DataFrame":
    """Expenses grouped by month."""
    return db.query_df(
        """
        SELECT strftime('%Y-%m', expense_date) AS month,
               SUM(amount) AS total
        FROM expenses
        GROUP BY month
        ORDER BY month
        """
    )


def profit_summary() -> dict:
    """Revenue minus expenses, with margin."""
    revenue = db.query_scalar("SELECT COALESCE(SUM(total_amount), 0) FROM sales")
    expenses = total_expenses()
    profit = revenue - expenses
    margin = (profit / revenue * 100) if revenue else 0.0
    return {"revenue": revenue, "expenses": expenses, "profit": profit, "margin_pct": margin}


def monthly_profit() -> "pd.DataFrame":
    """Profit per month by joining sales and expenses."""
    return db.query_df(
        """
        SELECT months.month, COALESCE(s.revenue, 0) AS revenue,
               COALESCE(e.expenses, 0) AS expenses,
               COALESCE(s.revenue, 0) - COALESCE(e.expenses, 0) AS profit
        FROM (
            SELECT strftime('%Y-%m', sale_date) AS month FROM sales
            UNION
            SELECT strftime('%Y-%m', expense_date) FROM expenses
        ) AS months
        LEFT JOIN (
            SELECT strftime('%Y-%m', sale_date) AS month, SUM(total_amount) AS revenue
            FROM sales GROUP BY month
        ) s ON s.month = months.month
        LEFT JOIN (
            SELECT strftime('%Y-%m', expense_date) AS month, SUM(amount) AS expenses
            FROM expenses GROUP BY month
        ) e ON e.month = months.month
        ORDER BY months.month
        """
    )


def finance_summary() -> str:
    """Human-readable summary of financial health."""
    p = profit_summary()
    cats = expenses_by_category()
    top_cat = cats.iloc[0] if not cats.empty else None
    lines = [
        f"Revenue: ${p['revenue']:,.2f}",
        f"Expenses: ${p['expenses']:,.2f}",
        f"Net profit: ${p['profit']:,.2f} ({p['margin_pct']:.1f}% margin)",
    ]
    if top_cat is not None:
        lines.append(f"Largest expense category: {top_cat['category']} (${top_cat['total']:,.2f})")
    return "\n".join(lines)


TOOLS = [total_expenses, expenses_by_category, monthly_expenses, profit_summary, monthly_profit]
