from langgraph.graph import StateGraph, END

from app.schemas.state_schema import VCState

# Specialist agents
from app.agent.market_agent import run_market_analysis
from app.agent.finance_agent import run_finance_analysis
from app.agent.founder_agent import run_founder_analysis

# Debate agents
from app.agent.bull_agent import run_bull_agent
from app.agent.bear_agent import run_bear_agent
from app.agent.bull_rebuttal import run_bull_rebuttal_agent

from app.agent.ic_judge_agent import run_ic_judge_agent


# ============================
# Specialist Analysis Nodes
# ============================

def market_node(state: VCState):

    analysis = run_market_analysis(state["deck_text"])

    return {
        "market_analysis": analysis,
        "messages": state["messages"] + [
            "Market analysis completed"
        ]
    }


def finance_node(state: VCState):

    analysis = run_finance_analysis(state["deck_text"])

    return {
        "finance_analysis": analysis,
        "messages": state["messages"] + [
            "Finance analysis completed"
        ]
    }


def founder_node(state: VCState):

    analysis = run_founder_analysis(state["deck_text"])

    return {
        "founder_analysis": analysis,
        "messages": state["messages"] + [
            "Founder analysis completed"
        ]
    }


# ============================
# Debate Nodes
# ============================

def bull_node(state: VCState):

    analysis = run_bull_agent(state)

    return {
        "bull_thesis": analysis,
        "messages": state["messages"] + [
            "Bull thesis generated"
        ]
    }


def bear_node(state: VCState):

    analysis = run_bear_agent(state)

    return {
        "bear_thesis": analysis,
        "messages": state["messages"] + [
            "Bear thesis generated"
        ]
    }


def rebuttal_node(state: VCState):

    analysis = run_bull_rebuttal_agent(state)

    return {
        "bull_rebuttal": analysis,
        "messages": state["messages"] + [
            "Bull rebuttal generated"
        ]
    }

def judge_node(state: VCState):

    analysis = run_ic_judge_agent(state)

    return {
        "investment_decision": analysis,
        "messages": state["messages"] + [
            "IC Judge decision completed"
        ]
    }


# ============================
# Build Graph
# ============================

graph = StateGraph(VCState)


# Specialist nodes
graph.add_node("market_agent", market_node)
graph.add_node("finance_agent", finance_node)
graph.add_node("founder_agent", founder_node)

# Debate nodes
graph.add_node("bull_agent", bull_node)
graph.add_node("bear_agent", bear_node)
graph.add_node("rebuttal_agent", rebuttal_node)

graph.add_node("judge_agent", judge_node)


# ============================
# Flow Definition
# ============================

graph.set_entry_point("market_agent")


# Specialist analysis flow
graph.add_edge("market_agent", "finance_agent")
graph.add_edge("finance_agent", "founder_agent")


# Debate flow
graph.add_edge("founder_agent", "bull_agent")
graph.add_edge("bull_agent", "bear_agent")
graph.add_edge("bear_agent", "rebuttal_agent")


# End
graph.add_edge("rebuttal_agent", "judge_agent")
graph.add_edge("judge_agent", END)

# ============================
# Compile Workflow
# ============================

workflow = graph.compile()