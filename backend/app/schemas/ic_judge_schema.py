from pydantic import BaseModel
from typing import List


class ICJudgeDecision(BaseModel):

    final_decision: str

    investment_conviction: float

    winning_side: str

    key_strengths: List[str]

    key_risks: List[str]

    investment_conditions: List[str]

    final_reasoning: str

    committee_summary: str