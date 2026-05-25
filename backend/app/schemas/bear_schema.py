from pydantic import BaseModel
from typing import List


class BearThesis(BaseModel):
    major_risks: List[str]
    execution_concerns: List[str]
    market_concerns: List[str]
    reasons_to_reject: List[str]
    confidence_score: float