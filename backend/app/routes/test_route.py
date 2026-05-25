from fastapi import APIRouter
from app.services.gemini_service import get_llm

router = APIRouter()

@router.get("/test-gemini")
async def test_gemini():
    llm = get_llm()

    response = llm.invoke(
        "Give a short VC analysis of an AI startup."
    )

    return {
        "response": response.content
    }