from dotenv import load_dotenv
load_dotenv()  # Load all env vars (including HTTP_PROXY, HTTPS_PROXY)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import course, chat, quiz, mindmap, path, distill

app = FastAPI(
    title="MentorAI Service",
    description="AI-powered learning platform backend",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(course.router, prefix="/api/course", tags=["course"])
app.include_router(chat.router, prefix="/api/chat", tags=["chat"])
app.include_router(quiz.router, prefix="/api/quiz", tags=["quiz"])
app.include_router(mindmap.router, prefix="/api/mindmap", tags=["mindmap"])
app.include_router(path.router, prefix="/api/path", tags=["path"])
app.include_router(distill.router, prefix="/api/distill", tags=["distill"])


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "mentor-ai"}
