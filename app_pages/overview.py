"""Overview page - greeting, KPI row, trend chart, top products, alerts, AI brief."""

import streamlit as st

from app_pages.common import ai_brief, get_metrics, money

st.title("Good morning 👋")
st.caption("Here's what needs your attention today.")

m = get_metrics()

# ---------- KPI Row ----------
with st.container(horizontal=True):
    st.metric(
        "Revenue",
        money(m["revenue"]),
        f"{m['rev_growth']:+.1f}% vs last month",
        border=True,
        chart_data=[float(v) for v in m["trend"]["Revenue"]],
        chart_type="line",
    )
    st.metric(
        "Net Profit",
        money(m["profit"]),
        f"{m['margin_pct']:.1f}% margin",
        border=True,
        chart_data=[float(v) for v in m["trend"]["Profit"]],
        chart_type="line",
    )
    st.metric(
        "Expenses",
        money(m["expenses"]),
        border=True,
        chart_data=[float(v) for v in m["trend"]["Expenses"]],
        chart_type="line",
    )
    st.metric("Total Orders", f"{m['orders']:,}", border=True)
    st.metric("Avg Order Value", money(m["aov"]), border=True)

st.divider()

# ---------- Charts + Top products ----------
col_chart, col_top = st.columns([2, 1])

with col_chart:
    with st.container(border=True):
        st.markdown("**Revenue & Profit Trend**")
        if not m["trend"].empty:
            st.area_chart(m["trend"][["Revenue", "Profit"]], color=["#2D5016", "#A8C594"], height=260)
        else:
            st.info("No sales data yet.")

with col_top:
    with st.container(border=True):
        st.markdown("**Top Selling Products**")
        top = m["top_products"]
        if not top.empty:
            for i, (_, p) in enumerate(top.head(5).iterrows()):
                c1, c2 = st.columns([3, 1])
                with c1:
                    st.markdown(
                        f"{'🥇' if i == 0 else f'{i + 1}.'} **{p['product_name']}**  \n"
                        f"<span style='font-size:11px;color:#9CA3AF;'>{int(p['units'])} units</span>",
                        unsafe_allow_html=True,
                    )
                with c2:
                    st.markdown(
                        f"<span style='font-family:monospace;font-weight:600;'>{money(p['sales'])}</span>",
                        unsafe_allow_html=True,
                    )
        else:
            st.info("No sales data.")

st.divider()

# ---------- Inventory Alerts + AI Brief ----------
col_alerts, col_brief = st.columns(2)

with col_alerts:
    with st.container(border=True):
        low = m["low_stock"]
        inv = m["inventory"]
        n_crit = len(low) if not low.empty else 0
        st.markdown(f"**Inventory Alerts** &nbsp; <span style='font-size:12px;color:#6B7280;'>"
                    f"{n_crit} critical</span>", unsafe_allow_html=True)
        if not inv.empty:
            ratio = (inv["stock_quantity"] / inv["reorder_level"].clip(lower=1))
            watch = inv[ratio <= 1.5]
            if not watch.empty:
                for _, r in watch.iterrows():
                    critical = r["stock_quantity"] <= r["reorder_level"]
                    bg = "#FFF5F5" if critical else "#FFFBF0"
                    bd = "#FECACA" if critical else "#FDE68A"
                    ic = "🔴" if critical else "🟠"
                    st.markdown(
                        f"""<div style="display:flex;justify-content:space-between;align-items:center;
                             padding:8px 12px;background:{bg};border:1px solid {bd};
                             border-radius:8px;margin-bottom:6px;">
                              <span style="font-size:13px;font-weight:500;">{ic} {r['product_name']}</span>
                              <span style="font-size:12px;color:#6B7280;font-family:monospace;">
                                {int(r['stock_quantity'])} left · reorder at {int(r['reorder_level'])}
                              </span>
                            </div>""",
                        unsafe_allow_html=True,
                    )
            else:
                st.success("All products sufficiently stocked ✅")

with col_brief:
    ai_brief()
