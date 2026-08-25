"""Sales agent - analyzes sales data and answers sales-related questions."""

from tools import sales


def run(question: str) -> str:
    """Handle a sales-related question using the sales tools."""
    q = question.lower()

    parts = [sales.sales_summary()]

    if "month" in q or "trend" in q or "over time" in q:
        monthly = sales.monthly_revenue()
        if not monthly.empty:
            parts.append("Monthly revenue:\n" + monthly.to_string(index=False))

    if "customer" in q or "top" in q or "who" in q:
        top = sales.top_customers(5)
        if not top.empty:
            parts.append("Top customers by spend:\n" + top.to_string(index=False))

    if "product" in q or "best" in q or "sell" in q:
        by_prod = sales.revenue_by_product()
        if not by_prod.empty:
            parts.append("Revenue by product:\n" + by_prod.head(10).to_string(index=False))

    return "\n\n".join(parts)
