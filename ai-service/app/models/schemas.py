from pydantic import BaseModel
from typing import Optional


class CourseGenerateRequest(BaseModel):
    topic: str
    level: str = "Intermediate"
    language: str = "en"
    num_chapters: int = 5
    model: Optional[str] = None


class LessonGenerateRequest(BaseModel):
    course_title: str
    chapter_title: str
    lesson_title: str
    level: str = "Intermediate"
    language: str = "en"
    model: Optional[str] = None


class ChatRequest(BaseModel):
    messages: list[dict]
    course_title: Optional[str] = None
    lesson_title: Optional[str] = None
    lesson_context: Optional[str] = None
    language: str = "en"
    model: Optional[str] = None


class QuizGenerateRequest(BaseModel):
    content: str
    num_questions: int = 5
    model: Optional[str] = None


class MindMapGenerateRequest(BaseModel):
    content: str
    title: Optional[str] = None
    model: Optional[str] = None


class LearningPathRequest(BaseModel):
    goal: str
    language: str = "en"
    model: Optional[str] = None


class DistillRequest(BaseModel):
    content: str
    language: str = "en"
    model: Optional[str] = None
