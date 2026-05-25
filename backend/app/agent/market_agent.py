import json

from app.services.gemini_service import get_llm
from app.schemas.market_schema import MarketAnalysis

llm = get_llm()


def run_market_analysis(deck_text: str):

    prompt = f"""
    You are a VC market analysis agent.

    Analyze the uploaded document.

    Return ONLY valid JSON.

    Required JSON format:

    {{
        "market_size": "...",
        "target_customers": ["..."],
        "competitors": ["..."],
        "market_risks": ["..."],
        "growth_potential": "...",
        "confidence_score": 0.0
    }}

    Analyze this document:

    {deck_text[:8000]}
    """

    response = llm.invoke(prompt)

    cleaned_response = response.content.strip()

    # Remove markdown formatting if Gemini adds it
    cleaned_response = cleaned_response.replace("```json", "")
    cleaned_response = cleaned_response.replace("```", "")

    parsed_json = json.loads(cleaned_response)

    validated_output = MarketAnalysis(**parsed_json)

    return validated_output.dict()