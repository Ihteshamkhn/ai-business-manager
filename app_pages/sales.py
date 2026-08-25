"""Sales page - KPIs, trend, category breakdown, top products."""

import streamlit as st

from app_pages.common import get_metrics, money

st.title("Sales")
st.caption("All channels · full history")

m = get_metrics()
sales = m["sales"]

# ---------- KPIs ----------
with st.container(horizontal=True):
    st.metric("Revenue", money(m["revenue"]), f"{m['rev_growth']:+.1f}% vs last month",
              border=True, chart_data=[float(v) for v in m["trend"]["Revenue"]], chart_type="line")
    st.metric("Orders", f"{m['orders']:,}", border=True)
    units = int(sales["quantity"].sum()) if not sales.empty else 0
    st.metric("Units Sold", f"{units:,}", border=True)
    st.metric("Avg Order Value", money(m["aov"]), border=True)

st.divider()

# ---------- Trend + Category pie ----------
col_trend, col_cat = st.columns([2, 1])

with col_trend:
    with st.container(border=True):
        st.markdown("**Sales Trend**")
        if not m["trend"].empty:
            st.area_chart(m["trend"]["Revenue"], color="#2D5016", height=240)
        else:
            st.info("No sales data.")

with col_cat:
    with st.container(border=True):
        st.markdown("**Sales by Category**")
        by_cat = m["by_category"]
        if not by_cat.empty:
            st.plotly_chart(
                {
                    "data": [
                        {
                            "type": "pie",
                            "labels": list(by_cat.index),
                            "values": [round(v / by_cat.sum() * 100, 1) for v in by_cat],
                            "hole": 0.55,
                            "marker": {"colors": ["#2D5016", "#5A8A3C", "#A8C594", "#D4E8C8", "#E8DCC8"]},
                        }
                    ],
                    "layout": {"showlegend": False, "height": 180, "margin": {"t": 0, "b": 0, "l": 0, "r": 0}},
                },
                use_container_width=False,
                width="stretch",
            )
            for cat, val in by_cat.items():
                pct = val / by_cat.sum() * 100
                st.markdown(
                    f"<div style='display:flex;justify-content:space-between;font-size:13px;'>"
                    f"<span>● {cat}</span><span style='font-family:monospace;font-weight:500;'>{pct:.0f}%</span></div>",
                    unsafe_allow_html=True,
                )
        else:
            st.info("No data.")

st.divider()

# ---------- Top products table ----------
with st.container(border=True):
    st.markdown("**Top Selling Products**")
    top = m["top_products"]
    if not top.empty:
        top = top.copy()
        top.insert(0, "#", range(1, len(top) + 1))
        top.columns = ["#", "Product", "Units Sold", "Revenue"]
        top["Revenue"] = top["Revenue"].map(money)
        st.dataframe(top, hide_index=True)
    else:
        st.info("No sales data.")
