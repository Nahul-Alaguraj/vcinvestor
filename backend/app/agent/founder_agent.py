import json

from app.services.gemini_service import get_llm
from app.schemas.founder_schema import FounderAnalysis

llm = get_llm()


def run_founder_analysis(deck_text: str):

    prompt = f"""
    You are a founder intelligence agent.

    Analyze the founders and team information from the uploaded document.

    Focus on:
    - founder strengths
    - execution capability
    - domain expertise
    - founder risks
    - team quality

    Return ONLY valid JSON.

    {{
        "founder_strengths": ["..."],
        "founder_risks": ["..."],
        "execution_signals": ["..."],
        "domain_expertise": "...",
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

    validated_output = FounderAnalysis(**parsed_json)

    return validated_output.dict()