import json

from app.services.gemini_service import get_llm
from app.schemas.ic_judge_schema import ICJudgeDecision

llm = get_llm()


def run_ic_judge_agent(state):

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

    bull_rebuttal = json.dumps(
        state["bull_rebuttal"],
        indent=2
    )

    prompt = f"""
You are the senior partner leading an investment committee.

You have received:
- specialist analyses
- bullish investment arguments
- bearish counterarguments
- rebuttals to those criticisms

Your task is to make the FINAL investment decision.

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

========================
BEAR THESIS
========================
{bear_thesis}

========================
BULL REBUTTAL
========================
{bull_rebuttal}

Your responsibilities:

1. Evaluate both bullish and bearish arguments
2. Determine which arguments survived scrutiny
3. Identify unresolved risks
4. Assess founder capability
5. Assess commercial viability
6. Determine whether this startup deserves investment

You must produce:
- a final decision
- investment conviction
- key strengths
- key weaknesses
- conditions required before investing
- final reasoning

IMPORTANT:
- Be balanced and analytical
- Do NOT blindly side with bull or bear
- Use evidence from all prior analyses
- Think like a top-tier VC partner
- Focus on asymmetric upside vs downside risk

Return ONLY valid JSON.

{{
    "final_decision": "INVEST" or "PASS",

    "investment_conviction": 0.0,

    "winning_side": "BULL" or "BEAR",

    "key_strengths": [
        "..."
    ],

    "key_risks": [
        "..."
    ],

    "investment_conditions": [
        "..."
    ],

    "final_reasoning": "...",

    "committee_summary": "..."
}}
"""

    response = llm.invoke(prompt)

    cleaned = response.content.strip()
    cleaned = cleaned.replace("```json", "")
    cleaned = cleaned.replace("```", "")

    parsed = json.loads(cleaned)

    validated = ICJudgeDecision(**parsed)

    return validated.dict()