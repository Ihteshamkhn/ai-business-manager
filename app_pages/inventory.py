"""Inventory page - stock table with status badges + AI reorder panel."""

import streamlit as st

from app_pages.common import badge, get_metrics, money, status_of

st.title("Inventory")

m = get_metrics()
inv = m["inventory"].copy()

if inv.empty:
    st.info("No inventory data.")
    st.stop()

inv["status"] = inv.apply(status_of, axis=1)
n_crit = (inv["status"] == "critical").sum()
n_warn = (inv["status"] == "warning").sum()
n_ok = (inv["status"] == "healthy").sum()

st.caption(f"{n_crit} critical · {n_warn} watch · {n_ok} healthy")

# ---------- AI Reorder Panel ----------
with st.container(border=True):
    st.markdown("#### ✨ AI Reorder Recommendations")
    st.caption("Products to reorder now based on stock level vs reorder threshold.")
    urgent = inv[inv["status"].isin(["critical", "warning"])].sort_values("stock_quantity")
    if not urgent.empty:
        for _, r in urgent.iterrows():
            suggested = max(int(r["reorder_level"] * 2 - r["stock_quantity"]), 0)
            st.markdown(
                f"""<div style="display:flex;justify-content:space-between;align-items:center;
                     padding:8px 12px;background:{'#FFF5F5' if r['status'] == 'critical' else '#FFFBF0'};
                     border:1px solid {'#FECACA' if r['status'] == 'critical' else '#FDE68A'};
                     border-radius:8px;margin-bottom:6px;">
                      <span style="font-size:13px;font-weight:500;">{r['product_name']}
                        <span style="color:#9CA3AF;font-weight:400;">· {r['supplier']}</span></span>
                      <span style="font-family:monospace;font-size:13px;color:#2D5016;font-weight:600;">
                        order {suggested} units</span>
                    </div>""",
                unsafe_allow_html=True,
            )
    else:
        st.success("No reorders needed — all stock levels healthy ✅")

st.divider()

# ---------- Stock table ----------
with st.container(border=True):
    st.markdown("**Current Stock**")
    table = inv.copy()
    table = table.rename(
        columns={
            "product_name": "Product",
            "category": "Category",
            "stock_quantity": "Stock",
            "reorder_level": "Reorder Level",
            "unit_cost": "Unit Cost",
            "supplier": "Supplier",
        }
    )
    table["Status"] = table.apply(lambda r: badge(r["status"]), axis=1)
    table["Unit Cost"] = table["Unit Cost"].map(money)
    cols = ["Product", "Category", "Stock", "Reorder Level", "Unit Cost", "Supplier", "Status"]
    st.dataframe(table[cols], hide_index=True)

# ---------- Raw data ----------
with st.expander("Inventory value"):
    total_value = float((inv["stock_quantity"] * inv["unit_cost"]).sum())
    st.metric("Total inventory value", money(total_value), border=True)
