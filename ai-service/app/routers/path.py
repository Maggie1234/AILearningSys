from fastapi import APIRouter
from app.models.schemas import LearningPathRequest
from app.services.llm import generate_json
from app.services.prompts import LEARNING_PATH_SYSTEM

router = APIRouter()


@router.post("/generate")
async def generate_learning_path(req: LearningPathRequest):
    """Generate a learning path from a goal."""
    messages = [
        {"role": "system", "content": LEARNING_PATH_SYSTEM},
        {
            "role": "user",
            "content": f"Create a learning path for this goal: {req.goal}\n\nLanguage: {req.language}",
        },
    ]

    result = await generate_json(messages, model=req.model)
    return result
