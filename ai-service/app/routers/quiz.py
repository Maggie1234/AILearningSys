from fastapi import APIRouter
from app.models.schemas import QuizGenerateRequest
from app.services.llm import generate_json
from app.services.prompts import QUIZ_SYSTEM

router = APIRouter()


@router.post("/generate")
async def generate_quiz(req: QuizGenerateRequest):
    """Generate quiz questions from content."""
    messages = [
        {
            "role": "system",
            "content": QUIZ_SYSTEM.format(num_questions=req.num_questions),
        },
        {
            "role": "user",
            "content": f"Generate quiz questions based on this content:\n\n{req.content}",
        },
    ]

    result = await generate_json(messages, model=req.model)
    return result
