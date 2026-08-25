"""Shared helpers for dashboard pages - data loading and derived metrics."""

import pandas as pd
import streamlit as st


@st.cache_data(ttl=300)
def load_table(name: str) -> pd.DataFrame:
    import database as db
    return db.query_df(f"SELECT * FROM {name}")


@st.cache_data(ttl=300)
def get_metrics() -> dict:
    """Compute all KPIs used across pages from the real database."""
    sales = load_table("sales")
    inv = load_table("inventory")
    exp = load_table("expenses")
    cust = load_table("customers")

    revenue = float(sales["total_amount"].sum()) if not sales.empty else 0.0
    expenses = float(exp["amount"].sum()) if not exp.empty else 0.0
    profit = revenue - expenses
    orders = int(len(sales))
    aov = revenue / orders if orders else 0.0

    monthly_rev = (
        sales.assign(month=sales["sale_date"].str[:7]).groupby("month")["total_amount"].sum()
        if not sales.empty else pd.Series(dtype=float)
    )
    monthly_exp = (
        exp.assign(month=exp["expense_date"].str[:7]).groupby("month")["amount"].sum()
        if not exp.empty else pd.Series(dtype=float)
    )
    trend = pd.DataFrame({"Revenue": monthly_rev, "Expenses": monthly_exp}).fillna(0)
    trend["Profit"] = trend["Revenue"] - trend["Expenses"]

    rev_growth = 0.0
    if len(trend) >= 2:
        prev, curr = trend["Revenue"].iloc[-2], trend["Revenue"].iloc[-1]
        rev_growth = ((curr - prev) / prev * 100) if prev else 0.0

    low = (
        inv[inv["stock_quantity"] <= inv["reorder_level"]]
        if not inv.empty else pd.DataFrame()
    )

    top_products = (
        sales.groupby("product_name")
        .agg(units=("quantity", "sum"), sales=("total_amount", "sum"))
        .sort_values("sales", ascending=False)
        .reset_index()
        if not sales.empty else pd.DataFrame(columns=["product_name", "units", "sales"])
    )

    by_category = (
        sales.groupby("category")["total_amount"].sum().sort_values(ascending=False)
        if not sales.empty else pd.Series(dtype=float)
    )

    exp_by_cat = (
        exp.groupby("category")["amount"].sum().sort_values(ascending=False)
        if not exp.empty else pd.Series(dtype=float)
    )

    return {
        "sales": sales,
        "inventory": inv,
        "expenses": exp,
        "customers": cust,
        "revenue": revenue,
        "expenses": expenses,
        "profit": profit,
        "orders": orders,
        "aov": aov,
        "margin_pct": (profit / revenue * 100) if revenue else 0.0,
        "rev_growth": rev_growth,
        "trend": trend,
        "low_stock": low,
        "top_products": top_products,
        "by_category": by_category,
        "exp_by_cat": exp_by_cat,
    }


def money(v: float) -> str:
    """Format a number as currency."""
    return f"${v:,.0f}"


def status_of(row) -> str:
    """Classify an inventory row as critical / warning / healthy."""
    ratio = row["stock_quantity"] / max(row["reorder_level"], 1)
    if row["stock_quantity"] <= row["reorder_level"]:
        return "critical"
    if ratio <= 1.5:
        return "warning"
    return "healthy"


def badge(status: str) -> str:
    colors = {
        "critical": ("#FEE2E2", "#DC2626", "Critical"),
        "warning": ("#FEF3C7", "#D97706", "Watch"),
        "healthy": ("#DCFCE7", "#16A34A", "Healthy"),
    }
    bg, fg, label = colors.get(status, ("#F3F0EB", "#6B7280", status))
    return (
        f'<span style="background:{bg};color:{fg};font-size:11px;font-weight:600;'
        f'padding:2px 10px;border-radius:999px;">{label}</span>'
    )


def ai_brief() -> None:
    """AI Business Brief card driven by real data + Groq."""
    m = get_metrics()

    attention: list[str] = []
    good: list[str] = []

    low = m["low_stock"]
    if not low.empty:
        for _, r in low.head(3).iterrows():
            attention.append(
                f"**{r['product_name']}** is low — {int(r['stock_quantity'])} left "
                f"(reorder at {int(r['reorder_level'])})"
            )
    else:
        good.append("All products are sufficiently stocked")

    if m["rev_growth"] >= 0:
        good.append(f"Revenue grew {m['rev_growth']:.1f}% vs last month to {money(m['revenue'])}")
    else:
        attention.append(f"Revenue declined {abs(m['rev_growth']):.1f}% vs last month")

    top = m["top_products"]
    if not top.empty:
        good.append(f"**{top.iloc[0]['product_name']}** remains your top revenue driver ({money(top.iloc[0]['sales'])})")

    biggest_exp = m["exp_by_cat"]
    if not biggest_exp.empty:
        attention.append(
            f"Largest expense category is **{biggest_exp.index[0]}** at {money(biggest_exp.iloc[0])}"
        )

    with st.container(border=True):
        st.markdown("#### ✨ AI Business Brief")
        c1, c2 = st.columns(2)
        with c1:
            st.markdown(
                f'<span style="color:#DC2626;font-weight:600;font-size:13px;">● '
                f'{len(attention)} things need attention</span>',
                unsafe_allow_html=True,
            )
            for item in attention[:4]:
                st.markdown(f"<span style='font-size:13px;color:#44403C;'>· {item}</span>",
                            unsafe_allow_html=True)
        with c2:
            st.markdown(
                f'<span style="color:#16A34A;font-weight:600;font-size:13px;">● '
                f'{len(good)} things going well</span>',
                unsafe_allow_html=True,
            )
            for item in good[:4]:
                st.markdown(f"<span style='font-size:13px;color:#44403C;'>· {item}</span>",
                            unsafe_allow_html=True)

        # AI recommendation via Groq
        rec = _groq_recommendation(m)
        st.markdown(
            f"""
            <div style="background:#F0F7EB;border-radius:8px;padding:12px 14px;
                        border:1px solid #C8DDB8;margin-top:12px;">
              <div style="font-size:11px;font-weight:600;color:#2D5016;text-transform:uppercase;
                          letter-spacing:0.05em;margin-bottom:4px;">✨ AI Recommendation</div>
              <div style="font-size:13px;color:#1C1917;line-height:1.5;">{rec}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )


@st.cache_data(ttl=600, show_spinner=False)
def _groq_recommendation(metrics_summary: str) -> str:
    """One-line Groq recommendation based on the business snapshot."""
    import os
    if not os.getenv("GROQ_API_KEY"):
        return "Configure GROQ_API_KEY in .env to enable live AI recommendations."
    try:
        from langchain_groq import ChatGroq
        llm = ChatGroq(
            model=os.getenv("GROQ_MODEL", "openai/gpt-oss-120b"),
            api_key=os.getenv("GROQ_API_KEY"),
            temperature=0,
        )
        result = llm.invoke(
            "You are a business advisor. In ONE short actionable sentence (max 30 words), "
            "state the single highest-priority action for this business:\n\n" + metrics_summary
        )
        return str(result.content).strip()
    except Exception as e:
        return f"AI unavailable ({e}). Focus on low-stock items and top sellers."
