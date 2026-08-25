"""High-level agent facade used by the Streamlit app.

Wraps the LangGraph workflow in a simple ask() interface.
"""

import os

from dotenv import load_dotenv

from graph import app_graph
from state import BusinessState

load_dotenv()


def ask(question: str, chat_history: list[str] | None = None) -> BusinessState:
    """Send a question through the multi-agent graph and return full state."""
    state: BusinessState = {
        "question": question,
        "chat_history": chat_history or [],
    }
    return app_graph.invoke(state)


def get_recommendation(question: str) -> tuple[str, str]:
    """Convenience: returns (department, final recommendation)."""
    result = ask(question)
    return result.get("department", "general"), result.get(
        "recommendation", "No recommendation generated."
    )


if __name__ == "__main__":
    dept, rec = get_recommendation("What products are running low on stock?")
    print(f"Department: {dept}\n\n{rec}")
