"""AI Manager page - chat with the multi-agent system, styled like the Figma design."""

import os

import streamlit as st
from dotenv import load_dotenv

load_dotenv()

from agent import ask  # noqa: E402

# ---------- Header (matches Figma AIManager header) ----------
st.markdown(
    """
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <div style="width:38px;height:38px;border-radius:10px;background:#2D5016;display:flex;
                  align-items:center;justify-content:center;font-size:19px;">✨</div>
      <div>
        <div style="font-size:20px;font-weight:700;color:#1C1917;">AI Business Manager</div>
        <div style="font-size:12px;color:#6B7280;">Your AI-powered business intelligence team</div>
      </div>
    </div>
    """,
    unsafe_allow_html=True,
)

groq_on = bool(os.getenv("GROQ_API_KEY"))
st.markdown(
    f"""
    <div style="display:inline-flex;align-items:center;gap:6px;background:#F0F7EB;
                border:1px solid #C8DDB8;border-radius:999px;padding:4px 12px;margin-bottom:16px;">
      <span style="width:7px;height:7px;border-radius:50%;background:{'#16A34A' if groq_on else '#DC2626'};
                   display:inline-block;"></span>
      <span style="font-size:11px;color:#2D5016;font-weight:600;">
        {'Online · Connected to business data via Groq' if groq_on else 'Offline · keyword routing only'}
      </span>
    </div>
    """,
    unsafe_allow_html=True,
)

SUGGESTED = [
    "What are my total sales?",
    "Which products should I reorder urgently?",
    "Why did my profit change last month?",
    "What should I promote next week?",
    "Find problems in my business data.",
]

ANALYSIS_STEPS = [
    "Understanding question",
    "Loading business data",
    "Analyzing sales / inventory / finance",
    "Generating recommendation",
]

# ---------- Session state ----------
if "messages" not in st.session_state:
    st.session_state.messages = []

# ---------- Empty state with suggestion chips ----------
if not st.session_state.messages:
    c1, c2, c3 = st.columns([1, 2, 1])
    with c2:
        st.markdown(
            """
            <div style="text-align:center;padding-top:24px;">
              <div style="width:56px;height:56px;border-radius:16px;background:#F0F7EB;
                          border:1px solid #C8DDB8;display:flex;align-items:center;
                          justify-content:center;font-size:26px;margin:0 auto 14px;">✨</div>
              <div style="font-size:18px;font-weight:700;color:#1C1917;margin-bottom:6px;">
                Ask me anything about your business</div>
              <div style="font-size:13px;color:#6B7280;margin-bottom:20px;">
                I analyze your sales, inventory, and finance data to give you actionable insights.</div>
            </div>
            """,
            unsafe_allow_html=True,
        )
        selected = st.pills("Try asking", SUGGESTED, label_visibility="collapsed")
        if selected:
            st.session_state.pending_question = selected
            st.rerun()
else:
    # ---------- Chat history ----------
    for msg in st.session_state.messages:
        if msg["role"] == "user":
            with st.chat_message("user"):
                st.markdown(msg["content"])
        else:
            with st.chat_message("assistant", avatar=":material/smart_toy:"):
                dept = msg.get("department")
                if dept:
                    st.caption(f"Routed to **{dept.title()}** agent")
                st.markdown(msg["content"])

# ---------- Handle pending suggestion ----------
prompt = None
if st.session_state.get("pending_question"):
    prompt = st.session_state.pop("pending_question")

# ---------- Chat input ----------
chat_input = st.chat_input("Ask a question about your business…", submit_mode="disable")
if chat_input:
    prompt = chat_input

if prompt:
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant", avatar=":material/smart_toy:"):
        # Animated analysis steps (like the Figma loading card)
        status = st.status("Analyzing…", expanded=True)
        with status:
            for step in ANALYSIS_STEPS:
                st.write(f"⏳ {step}")
        try:
            result = ask(prompt)
            status.update(label="Analysis complete ✅", state="complete", expanded=False)
            dept = result.get("department", "general").title()
            answer = result.get("recommendation", "No recommendation generated.")
            st.caption(f"Routed to **{dept}** agent")
            st.markdown(answer)
            assistant_msg = {"role": "assistant", "content": answer, "department": dept.lower()}
        except Exception as e:
            status.update(label="Analysis failed ❌", state="error", expanded=False)
            answer = f"⚠️ Error: {e}"
            st.error(answer)
            assistant_msg = {"role": "assistant", "content": answer}

    st.session_state.messages.append(assistant_msg)
    st.rerun()
