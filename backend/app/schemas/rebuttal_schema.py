from pydantic import BaseModel
from typing import List


class RebuttalPoint(BaseModel):

    bear_concern: str

    counter_argument: str


class BullRebuttal(BaseModel):

    rebuttals: List[RebuttalPoint]

    defended_points: List[str]

    surviving_strengths: List[str]

    revised_bull_case: str

    confidence_score: float