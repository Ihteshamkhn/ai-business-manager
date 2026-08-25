"""Finance page - P&L KPIs, revenue vs expenses, expense breakdown."""

import streamlit as st

from app_pages.common import get_metrics, money

st.title("Finance")
st.caption("Profit & Loss summary")

m = get_metrics()

# ---------- P&L KPIs ----------
with st.container(horizontal=True):
    st.metric("Revenue", money(m["revenue"]), f"{m['rev_growth']:+.1f}%", border=True)
    st.metric("Expenses", money(m["expenses"]), border=True)
    st.metric(
        "Net Profit",
        money(m["profit"]),
        f"{m['margin_pct']:.1f}% margin",
        border=True,
        chart_data=[float(v) for v in m["trend"]["Profit"]],
        chart_type="line",
    )
    st.metric("Profit Margin", f"{m['margin_pct']:.1f}%", border=True)

st.divider()

# ---------- Revenue vs Expenses + Expense breakdown ----------
col_trend, col_exp = st.columns(2)

with col_trend:
    with st.container(border=True):
        st.markdown("**Revenue vs Expenses**")
        if not m["trend"].empty:
            st.line_chart(m["trend"][["Revenue", "Expenses"]], color=["#2D5016", "#E8DCC8"], height=260)
        else:
            st.info("No data.")

with col_exp:
    with st.container(border=True):
        st.markdown("**Expense Breakdown**")
        exp = m["exp_by_cat"]
        if not exp.empty:
            st.bar_chart(exp, color="#D97706", height=220)
            for cat, val in exp.items():
                pct = val / exp.sum() * 100
                st.markdown(
                    f"<div style='display:flex;justify-content:space-between;font-size:13px;'>"
                    f"<span>{cat}</span>"
                    f"<span style='font-family:monospace;font-weight:500;'>{money(val)} · {pct:.0f}%</span></div>",
                    unsafe_allow_html=True,
                )
        else:
            st.info("No expense data.")
