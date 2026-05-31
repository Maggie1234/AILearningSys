from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.models.schemas import ChatRequest
from app.services.llm import generate_completion_stream
from app.services.prompts import MENTOR_SYSTEM

router = APIRouter()


@router.post("/message")
async def chat_message(req: ChatRequest):
    """Handle a chat message with the AI mentor (streaming)."""
    system_prompt = MENTOR_SYSTEM.format(
        course_title=req.course_title or "General",
        lesson_title=req.lesson_title or "General topic",
        lesson_context=req.lesson_context or "No specific context provided.",
        language=req.language,
    )

    messages = [{"role": "system", "content": system_prompt}] + req.messages

    async def stream():
        async for chunk in generate_completion_stream(messages, model=req.model):
            yield f"data: {chunk}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(stream(), media_type="text/event-stream")
