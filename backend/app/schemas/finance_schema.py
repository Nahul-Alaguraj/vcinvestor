from pydantic import BaseModel
from typing import List


class FinanceAnalysis(BaseModel):
    revenue_model: str
    financial_risks: List[str]
    suspicious_claims: List[str]
    scalability_assessment: str
    confidence_score: float