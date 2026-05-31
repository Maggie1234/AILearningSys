from fastapi import APIRouter
from app.models.schemas import MindMapGenerateRequest
from app.services.llm import generate_json
from app.services.prompts import MINDMAP_SYSTEM

router = APIRouter()


@router.post("/generate")
async def generate_mindmap(req: MindMapGenerateRequest):
    """Generate mind map structure from content."""
    messages = [
        {"role": "system", "content": MINDMAP_SYSTEM},
        {
            "role": "user",
            "content": f"Generate a mind map for this content:\n\n{req.content}",
        },
    ]

    result = await generate_json(messages, model=req.model)
    return result
