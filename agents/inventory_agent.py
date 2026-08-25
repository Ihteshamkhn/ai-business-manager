"""Inventory agent - stock levels, low-stock alerts, and restocking."""

from tools import inventory


def run(question: str) -> str:
    """Handle an inventory-related question using inventory tools."""
    q = question.lower()
    parts = [inventory.inventory_summary()]

    if "restock" in q or "reorder" in q or "order" in q or "buy" in q:
        suggestions = inventory.restock_suggestions()
        if not suggestions.empty:
            parts.append("Restock suggestions:\n" + suggestions.to_string(index=False))

    if "stock" in q or "level" in q or "product" in q:
        levels = inventory.stock_levels()
        if not levels.empty:
            parts.append("Current stock levels:\n" + levels.to_string(index=False))

    return "\n\n".join(parts)
