"""Customers page - segments, top customers, at-risk list."""

import streamlit as st

from app_pages.common import get_metrics, money

st.title("Customers")
st.caption("Customer base overview")

m = get_metrics()
cust = m["customers"]

if cust.empty:
    st.info("No customer data.")
    st.stop()

# ---------- KPIs ----------
with st.container(horizontal=True):
    st.metric("Total Customers", f"{len(cust):,}", border=True)
    total_rev = float(cust["total_spent"].sum())
    st.metric("Lifetime Value", money(total_rev), border=True)
    avg = float(cust["total_spent"].mean())
    st.metric("Avg Spend", money(avg), border=True)
    repeat = int((cust["num_orders"] > 1).sum())
    st.metric("Repeat Customers", f"{repeat:,}", border=True)

st.divider()

# ---------- Segments + Top customers ----------
col_seg, col_top = st.columns(2)

with col_seg:
    with st.container(border=True):
        st.markdown("**Revenue by Segment**")
        seg = cust.groupby("segment")["total_spent"].sum().sort_values(ascending=False)
        if not seg.empty:
            st.bar_chart(seg, color="#2D5016", height=220)
            for name, val in seg.items():
                n = (cust["segment"] == name).sum()
                st.markdown(
                    f"<div style='display:flex;justify-content:space-between;font-size:13px;'>"
                    f"<span>{name} <span style='color:#9CA3AF;'>({n})</span></span>"
                    f"<span style='font-family:monospace;font-weight:500;'>{money(val)}</span></div>",
                    unsafe_allow_html=True,
                )

with col_top:
    with st.container(border=True):
        st.markdown("**Top Customers**")
        top = cust.nlargest(5, "total_spent")
        for i, (_, r) in enumerate(top.iterrows()):
            medal = "🥇" if i == 0 else f"{i + 1}."
            st.markdown(
                f"""<div style="display:flex;justify-content:space-between;align-items:center;
                     padding:8px 0;border-bottom:1px solid #F0EDE8;">
                      <div>
                        <div style="font-size:13px;font-weight:500;">{medal} {r['customer_name']}</div>
                        <div style="font-size:11px;color:#9CA3AF;">{r['segment']} · {int(r['num_orders'])} orders</div>
                      </div>
                      <span style="font-family:monospace;font-weight:600;font-size:13px;">
                        {money(r['total_spent'])}</span>
                    </div>""",
                unsafe_allow_html=True,
            )

st.divider()

# ---------- Full customer table ----------
with st.container(border=True):
    st.markdown("**All Customers**")
    table = cust.rename(
        columns={
            "customer_name": "Customer",
            "email": "Email",
            "city": "City",
            "segment": "Segment",
            "total_spent": "Total Spent",
            "num_orders": "Orders",
            "last_purchase": "Last Purchase",
        }
    )
    table["Total Spent"] = table["Total Spent"].map(money)
    cols = ["Customer", "Email", "City", "Segment", "Total Spent", "Orders", "Last Purchase"]
    st.dataframe(table[cols], hide_index=True)
