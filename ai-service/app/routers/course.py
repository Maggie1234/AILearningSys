from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.models.schemas import CourseGenerateRequest, LessonGenerateRequest
from app.services.llm import generate_json, generate_completion_stream
from app.services.prompts import (
    COURSE_OUTLINE_SYSTEM,
    COURSE_OUTLINE_USER,
    LESSON_CONTENT_SYSTEM,
    LESSON_CONTENT_USER,
)

router = APIRouter()


@router.post("/generate-outline")
async def generate_course_outline(req: CourseGenerateRequest):
    """Generate a structured course outline from a topic."""
    messages = [
        {"role": "system", "content": COURSE_OUTLINE_SYSTEM},
        {
            "role": "user",
            "content": COURSE_OUTLINE_USER.format(
                topic=req.topic,
                level=req.level,
                language=req.language,
                num_chapters=req.num_chapters,
            ),
        },
    ]

    result = await generate_json(messages, model=req.model)
    return result


@router.post("/generate-lesson")
async def generate_lesson_content(req: LessonGenerateRequest):
    """Generate lesson content (streaming)."""
    messages = [
        {
            "role": "system",
            "content": LESSON_CONTENT_SYSTEM.format(
                language=req.language, level=req.level
            ),
        },
        {
            "role": "user",
            "content": LESSON_CONTENT_USER.format(
                course_title=req.course_title,
                chapter_title=req.chapter_title,
                lesson_title=req.lesson_title,
            ),
        },
    ]

    async def stream():
        async for chunk in generate_completion_stream(messages, model=req.model):
            yield chunk

    return StreamingResponse(stream(), media_type="text/plain")
