"""Customer agent - customer segmentation, retention, and insights."""

from tools import customers


def run(question: str) -> str:
    """Handle a customer-related question using customer tools."""
    q = question.lower()
    parts = [customers.customers_summary()]

    if "segment" in q or "group" in q:
        segs = customers.customers_by_segment()
        if not segs.empty:
            parts.append("Segment breakdown:\n" + segs.to_string(index=False))

    if "top" in q or "best" in q or "vip" in q:
        top = customers.top_customers(5)
        if not top.empty:
            parts.append("Top customers:\n" + top.to_string(index=False))

    if "risk" in q or "churn" in q or "retain" in q or "upsell" in q:
        risk = customers.at_risk_customers()
        if not risk.empty:
            parts.append(
                "At-risk / upsell candidates (frequent but low-spend):\n"
                + risk.to_string(index=False)
            )

    return "\n\n".join(parts)
