from pydantic import BaseModel
from typing import List


class FounderAnalysis(BaseModel):
    founder_strengths: List[str]
    founder_risks: List[str]
    execution_signals: List[str]
    domain_expertise: str
    confidence_score: float