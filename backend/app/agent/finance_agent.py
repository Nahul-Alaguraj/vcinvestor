import json

from app.services.gemini_service import get_llm
from app.schemas.finance_schema import FinanceAnalysis

llm = get_llm()


def run_finance_analysis(deck_text: str):

    prompt = f"""
    You are a startup finance analysis agent.

    Analyze the uploaded document.

    Focus on:
    - revenue model
    - scalability
    - suspicious projections
    - financial risks
    - unrealistic claims

    Return ONLY valid JSON.

    {{
        "revenue_model": "...",
        "financial_risks": ["..."],
        "suspicious_claims": ["..."],
        "scalability_assessment": "...",
        "confidence_score": 0.0
    }}

    Document:
    {deck_text[:8000]}
    """

    response = llm.invoke(prompt)

    cleaned_response = response.content.strip()
    cleaned_response = cleaned_response.replace("```json", "")
    cleaned_response = cleaned_response.replace("```", "")

    parsed_json = json.loads(cleaned_response)

    validated_output = FinanceAnalysis(**parsed_json)

    return validated_output.dict()