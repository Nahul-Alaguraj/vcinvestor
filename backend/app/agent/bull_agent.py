import json

from app.services.gemini_service import get_llm
from app.schemas.bull_schema import BullThesis

llm = get_llm()


def run_bull_agent(state):

    prompt = f"""
    You are a bullish VC investment agent.

    Based ONLY on the provided analyses,
    build the strongest possible investment thesis.

    MARKET ANALYSIS:
    {state["market_analysis"]}

    FINANCE ANALYSIS:
    {state["finance_analysis"]}

    FOUNDER ANALYSIS:
    {state["founder_analysis"]}

    Return ONLY valid JSON.

    {{
        "investment_strengths": ["..."],
        "growth_opportunities": ["..."],
        "competitive_advantages": ["..."],
        "overall_bull_case": "...",
        "confidence_score": 0.0
    }}
    """

    response = llm.invoke(prompt)

    cleaned = response.content.strip()
    cleaned = cleaned.replace("```json", "")
    cleaned = cleaned.replace("```", "")

    parsed = json.loads(cleaned)

    validated = BullThesis(**parsed)

    return validated.dict()