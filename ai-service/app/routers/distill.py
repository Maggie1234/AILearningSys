from fastapi import APIRouter, UploadFile, File, Form
from app.models.schemas import DistillRequest
from app.services.llm import generate_json
from app.services.pdf_parser import extract_text_from_pdf
from app.services.prompts import DISTILL_SYSTEM

router = APIRouter()


@router.post("/text")
async def distill_text(req: DistillRequest):
    """Distill knowledge from text content."""
    messages = [
        {
            "role": "system",
            "content": DISTILL_SYSTEM.format(language=req.language),
        },
        {"role": "user", "content": req.content},
    ]

    result = await generate_json(messages, model=req.model)
    return result


@router.post("/upload")
async def distill_upload(
    file: UploadFile = File(...),
    language: str = Form("en"),
    model: str = Form(None),
):
    """Distill knowledge from an uploaded file (PDF or text)."""
    content = await file.read()

    if file.filename and file.filename.lower().endswith(".pdf"):
        text = extract_text_from_pdf(content)
    else:
        text = content.decode("utf-8")

    # Truncate very long documents
    if len(text) > 15000:
        text = text[:15000] + "\n\n[... content truncated for processing ...]"

    messages = [
        {
            "role": "system",
            "content": DISTILL_SYSTEM.format(language=language),
        },
        {"role": "user", "content": text},
    ]

    result = await generate_json(messages, model=model)
    result["filename"] = file.filename
    return result
