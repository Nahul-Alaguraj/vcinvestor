import json

from app.services.gemini_service import get_llm
from app.schemas.rebuttal_schema import BullRebuttal

llm = get_llm()


def run_bull_rebuttal_agent(state):

    market_analysis = json.dumps(
        state["market_analysis"],
        indent=2
    )

    finance_analysis = json.dumps(
        state["finance_analysis"],
        indent=2
    )

    founder_analysis = json.dumps(
        state["founder_analysis"],
        indent=2
    )

    bull_thesis = json.dumps(
        state["bull_thesis"],
        indent=2
    )

    bear_thesis = json.dumps(
        state["bear_thesis"],
        indent=2
    )

    prompt = f"""
You are the bullish partner at a VC investment committee.

A skeptical partner has challenged your investment thesis.

Your job is to defend the investment where appropriate.

========================
MARKET ANALYSIS
========================
{market_analysis}

========================
FINANCE ANALYSIS
========================
{finance_analysis}

========================
FOUNDER ANALYSIS
========================
{founder_analysis}

========================
ORIGINAL BULL THESIS
========================
{bull_thesis}

========================
BEAR THESIS
========================
{bear_thesis}

Your responsibilities:

1. Respond directly to criticisms made in the bear thesis
2. Defend the strongest surviving arguments
3. Concede weak points if necessary
4. Reframe risks into opportunities where justified
5. Explain why the startup may still be a strong investment
6. Produce a revised bull case after criticism

IMPORTANT:
- Do NOT ignore bear arguments
- Directly reference bear concerns
- Avoid repeating the original bull thesis
- Be analytical and evidence-driven
- Maintain realistic optimism
- Acknowledge legitimate risks

Return ONLY valid JSON.

{{
    "rebuttals": [
        {{
            "bear_concern": "...",
            "counter_argument": "..."
        }}
    ],

    "defended_points": [
        "..."
    ],

    "surviving_strengths": [
        "..."
    ],

    "revised_bull_case": "...",

    "confidence_score": 0.0
}}
"""

    response = llm.invoke(prompt)

    cleaned = response.content.strip()
    cleaned = cleaned.replace("```json", "")
    cleaned = cleaned.replace("```", "")

    parsed = json.loads(cleaned)

    validated = BullRebuttal(**parsed)

    return validated.dict()