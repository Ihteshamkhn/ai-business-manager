"""Inventory-related tool functions used by the inventory agent."""

import pandas as pd

import database as db


def low_stock_items() -> "pd.DataFrame":
    """Products at or below their reorder level."""
    return db.query_df(
        """
        SELECT product_name, category, stock_quantity, reorder_level, supplier
        FROM inventory
        WHERE stock_quantity <= reorder_level
        ORDER BY stock_quantity / MAX(reorder_level, 1)
        """
    )


def stock_levels() -> "pd.DataFrame":
    """All products with current stock."""
    return db.query_df(
        """
        SELECT product_name, category, stock_quantity, reorder_level, unit_cost
        FROM inventory
        ORDER BY stock_quantity ASC
        """
    )


def total_inventory_value() -> float:
    """Total value of stock on hand."""
    return db.query_scalar("SELECT COALESCE(SUM(stock_quantity * unit_cost), 0) FROM inventory")


def restock_suggestions() -> "pd.DataFrame":
    """Suggested reorder quantities for low-stock items."""
    return db.query_df(
        """
        SELECT product_name, supplier,
               (reorder_level * 2 - stock_quantity) AS suggested_order_qty
        FROM inventory
        WHERE stock_quantity <= reorder_level
        """
    )


def inventory_summary() -> str:
    """Human-readable summary of inventory status."""
    low = low_stock_items()
    value = total_inventory_value()
    lines = [
        f"Total inventory value: ${value:,.2f}",
        f"{len(low)} product(s) below reorder level:",
    ]
    if not low.empty:
        for _, row in low.iterrows():
            lines.append(
                f"  - {row['product_name']}: {row['stock_quantity']} left "
                f"(reorder at {row['reorder_level']}, supplier: {row['supplier']})"
            )
    else:
        lines.append("  - All products are sufficiently stocked.")
    return "\n".join(lines)


TOOLS = [low_stock_items, stock_levels, total_inventory_value, restock_suggestions]
