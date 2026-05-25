from fastapi import APIRouter, UploadFile, File
import os
import shutil

from app.utils.pdf_parser import extract_text_from_pdf
from app.graph.workflow import workflow

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/run-analysis")
async def run_analysis(file: UploadFile = File(...)):

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    deck_text = extract_text_from_pdf(file_path)

    initial_state = {
        "deck_text": deck_text,
        "market_analysis": None,
        "finance_analysis": None,
        "founder_analysis": None,
        "bull_thesis": None,
        "bear_thesis": None,
        "bull_rebuttal": None,
        "final_recommendation": None,
        "messages": []
    }

    result = workflow.invoke(initial_state)

    return result