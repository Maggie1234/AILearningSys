const AI_SERVICE_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";

export async function generateCourseOutline(params: {
  topic: string;
  level?: string;
  language?: string;
  num_chapters?: number;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/course/generate-outline`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to generate course outline");
  return res.json();
}

export async function generateLessonContent(params: {
  course_title: string;
  chapter_title: string;
  lesson_title: string;
  level?: string;
  language?: string;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/course/generate-lesson`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to generate lesson");
  return res;
}

export async function sendChatMessage(params: {
  messages: { role: string; content: string }[];
  course_title?: string;
  lesson_title?: string;
  lesson_context?: string;
  language?: string;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/chat/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to send message");
  return res;
}

export async function generateQuiz(params: {
  content: string;
  num_questions?: number;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/quiz/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to generate quiz");
  return res.json();
}

export async function generateMindMap(params: {
  content: string;
  title?: string;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/mindmap/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to generate mind map");
  return res.json();
}

export async function generateLearningPath(params: {
  goal: string;
  language?: string;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/path/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to generate learning path");
  return res.json();
}

export async function distillText(params: {
  content: string;
  language?: string;
  model?: string;
}) {
  const res = await fetch(`${AI_SERVICE_URL}/api/distill/text`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to distill content");
  return res.json();
}

export async function distillFile(file: File, language?: string, model?: string) {
  const formData = new FormData();
  formData.append("file", file);
  if (language) formData.append("language", language);
  if (model) formData.append("model", model);

  const res = await fetch(`${AI_SERVICE_URL}/api/distill/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to distill file");
  return res.json();
}
