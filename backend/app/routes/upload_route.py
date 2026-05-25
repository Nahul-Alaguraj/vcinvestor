from fastapi import APIRouter, UploadFile, File
import os
import shutil

from app.utils.pdf_parser import extract_text_from_pdf
from app.agent.market_agent import run_market_analysis

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    extracted_text = extract_text_from_pdf(file_path)

    market_analysis = run_market_analysis(extracted_text)

    return {
        "filename": file.filename,
        "market_analysis": market_analysis
    }