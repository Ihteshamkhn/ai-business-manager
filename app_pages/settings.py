"""Settings page - environment status and data management."""

import os

import streamlit as st
from dotenv import load_dotenv

load_dotenv()

st.title("Settings")

# ---------- AI Configuration ----------
with st.container(border=True):
    st.markdown("#### ✨ AI Configuration")
    groq_on = bool(os.getenv("GROQ_API_KEY"))
    c1, c2 = st.columns(2)
    with c1:
        st.markdown(f"**Groq API:** {'🟢 Connected' if groq_on else '🔴 Not configured'}")
    with c2:
        st.markdown(f"**Model:** `{os.getenv('GROQ_MODEL', 'openai/gpt-oss-120b')}`")
    if not groq_on:
        st.info("Add `GROQ_API_KEY=your_key` to the `.env` file to enable LLM routing and recommendations.")

# ---------- Data ----------
with st.container(border=True):
    st.markdown("#### 🗂️ Data")
    st.caption("The app reads from `data/*.csv` and caches into `business.db` (SQLite).")
    if st.button("Rebuild database from CSVs", icon=":material/refresh:"):
        import database
        database.init_db(force=True)
        st.cache_data.clear()
        st.toast("Database rebuilt!", icon="✅")

# ---------- About ----------
with st.container(border=True):
    st.markdown("#### ℹ️ About")
    st.markdown(
        "**AI Business Manager** — a multi-agent business intelligence app.\n\n"
        "Agents: Sales · Inventory · Finance · Customers · Recommendation\n\n"
        "Built with Streamlit, LangGraph, and Groq."
    )
