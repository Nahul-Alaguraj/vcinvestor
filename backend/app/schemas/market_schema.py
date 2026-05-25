from pydantic import BaseModel
from typing import List


class MarketAnalysis(BaseModel):
    market_size: str
    target_customers: List[str]
    competitors: List[str]
    market_risks: List[str]
    growth_potential: str
    confidence_score: float