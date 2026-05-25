import json

from app.services.gemini_service import get_llm
from app.schemas.bear_schema import BearThesis

llm = get_llm()


def run_bear_agent(state):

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

    prompt = f"""
You are a highly skeptical VC investment committee partner.

Your role is to aggressively challenge the investment case.

You are reviewing the following analyses.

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
BULL THESIS
========================
{bull_thesis}

Your responsibilities:

1. Attack assumptions made in the bull thesis
2. Identify contradictions between analyses
3. Challenge unrealistic optimism
4. Highlight commercialization weaknesses
5. Point out scalability concerns
6. Explain why technical success may not translate into business success
7. Focus on concrete reasons the startup could fail

IMPORTANT:
- Directly reference claims from the bull thesis
- Use evidence from finance and market analysis
- Avoid generic criticism
- Be analytical and adversarial
- Do NOT repeat the bull thesis
- Focus on weaknesses that materially affect investment viability

Return ONLY valid JSON.

{{
    "major_risks": [
        "..."
    ],
    "execution_concerns": [
        "..."
    ],
    "market_concerns": [
        "..."
    ],
    "reasons_to_reject": [
        "..."
    ],
    "confidence_score": 0.0
}}
"""

    response = llm.invoke(prompt)

    cleaned = response.content.strip()
    cleaned = cleaned.replace("```json", "")
    cleaned = cleaned.replace("```", "")

    parsed = json.loads(cleaned)

    validated = BearThesis(**parsed)

    return validated.dict()