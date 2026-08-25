"""Finance agent - expenses, profit, and financial health analysis."""

from tools import finance


def run(question: str) -> str:
    """Handle a finance-related question using finance tools."""
    q = question.lower()
    parts = [finance.finance_summary()]

    if "expense" in q or "cost" in q or "spend" in q:
        cats = finance.expenses_by_category()
        if not cats.empty:
            parts.append("Expenses by category:\n" + cats.to_string(index=False))

    if "profit" in q or "margin" in q or "month" in q or "trend" in q:
        mp = finance.monthly_profit()
        if not mp.empty:
            parts.append("Monthly profit:\n" + mp.to_string(index=False))

    return "\n\n".join(parts)
