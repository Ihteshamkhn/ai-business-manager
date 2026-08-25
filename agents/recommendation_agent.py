"""Recommendation agent - synthesizes all agent outputs into business advice."""

import os

from dotenv import load_dotenv

load_dotenv()

from state import BusinessState  # noqa: E402

try:  # Optional LLM-powered synthesis
    from langchain_groq import ChatGroq
    _HAS_LLM = bool(os.getenv("GROQ_API_KEY"))
except ImportError:
    _HAS_LLM = False


SYSTEM_PROMPT = (
    "You are a senior business consultant. Using the department reports provided, "
    "write a concise executive summary with 3-5 actionable recommendations. "
    "Be specific, reference the numbers, and prioritize by business impact."
)


def _rule_based_recommendation(state: BusinessState) -> str:
    """Fallback synthesis when no LLM is configured."""
    recs = ["📋 Business Recommendations"]

    sales_resp = state.get("sales_response", "")
    inv_resp = state.get("inventory_response", "")
    fin_resp = state.get("finance_response", "")
    cust_resp = state.get("customer_response", "")

    if "below reorder level" in inv_resp and not inv_resp.endswith("sufficiently stocked."):
        recs.append("1. 📦 Restock low-inventory items soon to avoid stockouts (see inventory report).")
    else:
        recs.append("1. 📦 Inventory is healthy - no urgent reorders needed.")

    if "Net profit" in fin_resp:
        neg = "-" in fin_resp.split("Net profit")[1].split("\n")[0]
        if neg:
            recs.append("2. 💸 You are running at a loss - review top expense categories for cuts.")
        else:
            recs.append("2. 💰 Profitability is positive - consider reinvesting margin into marketing.")

    if sales_resp:
        recs.append("3. 📈 Double down on your best-selling products with targeted promotions.")

    if cust_resp:
        recs.append("4. 🤝 Launch a loyalty/upsell campaign for frequent but low-spend customers.")

    recs.append("5. 🔁 Review these metrics weekly to catch trends early.")
    return "\n".join(recs)


def _llm_recommendation(state: BusinessState) -> str | None:
    """LLM-based synthesis, returns None if unavailable."""
    if not _HAS_LLM:
        return None
    try:
        llm = ChatGroq(
            model=os.getenv("GROQ_MODEL", "openai/gpt-oss-120b"),
            api_key=os.getenv("GROQ_API_KEY"),
            temperature=0,
        )
        reports = "\n\n".join(
            f"## {name}\n{state.get(key, '')}"
            for name, key in [
                ("Sales", "sales_response"),
                ("Inventory", "inventory_response"),
                ("Finance", "finance_response"),
                ("Customers", "customer_response"),
            ]
        )
        result = llm.invoke(
            [
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Question: {state.get('question', '')}\n\n{reports}"},
            ]
        )
        return result.content
    except Exception as e:
        print(f"[recommendation_agent] LLM synthesis failed, using rules: {e}")
        return None


def run(state: BusinessState) -> dict:
    """Graph node: produce the final recommendation."""
    final = _llm_recommendation(state) or _rule_based_recommendation(state)
    return {"recommendation": final}
