"""AI Business Manager - multi-agent dashboard matching the Figma UI design."""

import os

import pandas as pd
import streamlit as st
from dotenv import load_dotenv

load_dotenv()

st.set_page_config(
    page_title="AI Business Manager",
    page_icon="✨",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ---------- Data layer ----------
import database as db  # noqa: E402


@st.cache_data(ttl=300)
def load_table(name: str) -> pd.DataFrame:
    return db.query_df(f"SELECT * FROM {name}")


# ---------- Navigation (matches Figma sidebar) ----------
page = st.navigation(
    [
        st.Page("app_pages/overview.py", title="Overview", icon=":material/dashboard:", default=True),
        st.Page("app_pages/ai_manager.py", title="AI Manager", icon=":material/smart_toy:"),
        st.Page("app_pages/sales.py", title="Sales", icon=":material/trending_up:"),
        st.Page("app_pages/inventory.py", title="Inventory", icon=":material/inventory_2:"),
        st.Page("app_pages/finance.py", title="Finance", icon=":material/payments:"),
        st.Page("app_pages/customers_page.py", title="Customers", icon=":material/group:"),
        st.Page("app_pages/settings.py", title="Settings", icon=":material/settings:"),
    ],
    position="sidebar",
)

# ---------- Sidebar branding (matches Figma logo block) ----------
with st.sidebar:
    st.markdown(
        """
        <div style="display:flex;align-items:center;gap:8px;padding:4px 4px 16px;">
          <div style="width:34px;height:34px;border-radius:9px;background:#2D5016;display:flex;
                      align-items:center;justify-content:center;font-size:17px;">✨</div>
          <div>
            <div style="font-weight:700;font-size:14px;color:#1C1917;line-height:1.2;">AI Business</div>
            <div style="font-size:12px;color:#6B7280;line-height:1.2;">Manager</div>
          </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

page.run()

# ---------- Sidebar footer: LLM status + user chip ----------
with st.sidebar:
    st.divider()
    groq_on = bool(os.getenv("GROQ_API_KEY"))
    if groq_on:
        st.success("Groq AI connected", icon=":material/check_circle:")
    else:
        st.warning("LLM not configured — add GROQ_API_KEY to .env")
    if st.button("Rebuild database from CSVs", icon=":material/refresh:"):
        import database
        database.init_db(force=True)
        st.cache_data.clear()
        st.toast("Database rebuilt!", icon="✅")

    st.divider()
    st.markdown(
        """
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:32px;height:32px;border-radius:50%;background:#E8DCC8;display:flex;
                      align-items:center;justify-content:center;font-weight:700;font-size:12px;
                      color:#4A3728;">ZB</div>
          <div>
            <div style="font-weight:600;font-size:13px;color:#1C1917;">Zaid Butt</div>
            <div style="font-size:11px;color:#9CA3AF;">Business Owner</div>
          </div>
        </div>
        """,
        unsafe_allow_html=True,
    )
