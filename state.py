"""Central state definition shared by all agents."""

from typing import Annotated, TypedDict
from operator import add


class BusinessState(TypedDict):
    """State that flows through the agent graph."""

    # Raw user question / task
    question: str

    # Which department the query belongs to
    department: str  # sales | inventory | finance | customers | general

    # Individual agent responses
    sales_response: str
    inventory_response: str
    finance_response: str
    customer_response: str

    # Collected tool outputs / data summaries
    context: Annotated[list[str], add]

    # Final synthesized recommendation
    recommendation: str

    # Conversation history
    chat_history: Annotated[list[str], add]
