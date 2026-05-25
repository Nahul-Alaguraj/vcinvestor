from pydantic import BaseModel
from typing import List


class BullThesis(BaseModel):
    investment_strengths: List[str]
    growth_opportunities: List[str]
    competitive_advantages: List[str]
    overall_bull_case: str
    confidence_score: float