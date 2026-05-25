from typing import TypedDict, List, Dict, Any


class VCState(TypedDict):
    deck_text: str

    market_analysis: Dict[str, Any]
    finance_analysis: Dict[str, Any]
    founder_analysis: Dict[str, Any]

    bull_thesis: Dict[str, Any]
    bear_thesis: Dict[str, Any]
    bull_rebuttal: Dict[str, Any]
    investment_decision: Dict[str, Any]

    messages: List[str]
