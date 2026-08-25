"""LangGraph workflow: route question -> department agents -> recommendation."""

import os

from dotenv import load_dotenv

load_dotenv()

from langgraph.graph import END, StateGraph  # noqa: E402

from agents import finance_agent, inventory_agent, recommendation_agent, sales_agent
from agents import customers_agent  # noqa: F401  (kept for parity with folder layout)
from state import BusinessState

# Optional LLM for routing; falls back to keyword routing without it.
try:
    from langchain_groq import ChatGroq
    _HAS_LLM = bool(os.getenv("GROQ_API_KEY"))
except ImportError:
    _HAS_LLM = False

ROUTER_PROMPT = (
    "Classify the user's business question into exactly one department:\n"
    "sales, inventory, finance, customers, or general.\n"
    "Answer with only the department name."
)

KEYWORD_ROUTES = {
    "sales": ["sale", "revenue", "order value", "sold", "units", "top product"],
    "inventory": ["stock", "inventory", "restock", "reorder", "supplier", "warehouse"],
    "finance": ["expense", "profit", "cost", "margin", "budget", "cash"],
    "customers": ["customer", "segment", "churn", "retention", "loyal", "upsell"],
}


def _route_with_llm(question: str) -> str:
    try:
        llm = ChatGroq(
            model=os.getenv("GROQ_MODEL", "openai/gpt-oss-120b"),
            api_key=os.getenv("GROQ_API_KEY"),
            temperature=0,
        )
        result = llm.invoke(
            [{"role": "system", "content": ROUTER_PROMPT},
             {"role": "user", "content": question}]
        )
        dept = str(result.content).strip().lower()
        return dept if dept in KEYWORD_ROUTES or dept == "general" else "general"
    except Exception:
        return _route_by_keywords(question)


def _route_by_keywords(question: str) -> str:
    q = question.lower()
    scores = {dept: sum(kw in q for kw in kws) for dept, kws in KEYWORD_ROUTES.items()}
    best = max(scores, key=scores.get)
    return best if scores[best] > 0 else "general"


def router_node(state: BusinessState) -> dict:
    """Graph node: decide which department handles the question."""
    question = state["question"]
    dept = _route_with_llm(question) if _HAS_LLM else _route_by_keywords(question)
    return {"department": dept}


def sales_node(state: BusinessState) -> dict:
    return {"sales_response": sales_agent.run(state["question"]),
            "context": [f"[sales] {state['question']}"]}


def inventory_node(state: BusinessState) -> dict:
    return {"inventory_response": inventory_agent.run(state["question"]),
            "context": [f"[inventory] {state['question']}"]}


def finance_node(state: BusinessState) -> dict:
    return {"finance_response": finance_agent.run(state["question"]),
            "context": [f"[finance] {state['question']}"]}


def customers_node(state: BusinessState) -> dict:
    from agents.customers_agent import run as customers_run
    return {"customer_response": customers_run(state["question"]),
            "context": [f"[customers] {state['question']}"]}


def general_node(state: BusinessState) -> dict:
    """Run all departments for a broad question."""
    return {
        "sales_response": sales_agent.run(state["question"]),
        "inventory_response": inventory_agent.run(state["question"]),
        "finance_response": finance_agent.run(state["question"]),
        "customer_response": None,
        "context": [f"[general] {state['question']}"],
    }


def build_graph():
    """Build and compile the multi-agent business graph."""
    graph = StateGraph(BusinessState)

    graph.add_node("router", router_node)
    graph.add_node("sales", sales_node)
    graph.add_node("inventory", inventory_node)
    graph.add_node("finance", finance_node)
    graph.add_node("customers", customers_node)
    graph.add_node("general", general_node)
    graph.add_node("recommendation", recommendation_agent.run)

    graph.set_entry_point("router")

    def decide_department(state: BusinessState) -> str:
        return state.get("department", "general")

    graph.add_conditional_edges(
        "router",
        decide_department,
        {
            "sales": "sales",
            "inventory": "inventory",
            "finance": "finance",
            "customers": "customers",
            "general": "general",
        },
    )

    for node in ["sales", "inventory", "finance", "customers", "general"]:
        graph.add_edge(node, "recommendation")

    graph.add_edge("recommendation", END)

    return graph.compile()


# Compiled app ready to invoke
app_graph = build_graph()


if __name__ == "__main__":
    result = app_graph.invoke({
        "question": "How is the business doing and what should I focus on?",
        "chat_history": [],
    })
    print("Department:", result["department"])
    print("\n--- Recommendation ---\n", result["recommendation"])
