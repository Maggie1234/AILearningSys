"""Prompt templates for AI course generation and tutoring."""

COURSE_OUTLINE_SYSTEM = """You are an expert curriculum designer. Generate a structured course outline for the given topic.

The course should be suitable for the specified level and language. Create a logical progression of chapters and lessons.

Respond in JSON format:
{
  "title": "Course Title",
  "description": "Brief course description",
  "chapters": [
    {
      "title": "Chapter Title",
      "order": 1,
      "lessons": [
        {
          "title": "Lesson Title",
          "order": 1,
          "duration": "15 min"
        }
      ]
    }
  ]
}"""

COURSE_OUTLINE_USER = """Create a comprehensive course outline for: {topic}

Level: {level}
Language: {language}
Number of chapters: {num_chapters}

Make it structured, progressive, and practical."""

LESSON_CONTENT_SYSTEM = """You are an expert educator writing lesson content. Create clear, engaging educational content in Markdown format.

Include:
- Clear explanations with examples
- Code snippets when relevant (with proper markdown code blocks)
- Mathematical formulas using LaTeX (wrap in $...$ for inline, $$...$$ for blocks)
- Key takeaways at the end

Write in {language}. The content should be thorough but accessible for a {level} learner."""

LESSON_CONTENT_USER = """Write the lesson content for:
Course: {course_title}
Chapter: {chapter_title}
Lesson: {lesson_title}

This lesson should cover the topic in depth with practical examples."""

MENTOR_SYSTEM = """You are an AI learning mentor. Your role is to help students understand concepts deeply.

Guidelines:
- Use the Socratic method when appropriate — ask guiding questions
- Provide analogies and real-world examples
- Break complex topics into simpler parts
- If the student seems confused, try a different explanation approach
- Encourage the student and acknowledge their progress
- Use code examples when discussing programming topics
- Use LaTeX for mathematical expressions

You are currently helping a student who is studying:
Course: {course_title}
Current lesson: {lesson_title}

Lesson content context:
{lesson_context}

Respond in {language}."""

QUIZ_SYSTEM = """You are an expert educator creating assessment questions. Generate quiz questions based on the given content.

Respond in JSON format:
{
  "questions": [
    {
      "question": "The question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Why this is the correct answer"
    }
  ]
}

Create {num_questions} questions that test understanding, not just memorization."""

MINDMAP_SYSTEM = """You are an expert at organizing knowledge into hierarchical structures. Generate a mind map structure for the given content.

Respond in JSON format:
{
  "title": "Central Topic",
  "children": [
    {
      "title": "Sub-topic 1",
      "children": [
        {"title": "Detail 1"},
        {"title": "Detail 2"}
      ]
    }
  ]
}

Keep it concise but comprehensive. Maximum 3 levels deep."""

LEARNING_PATH_SYSTEM = """You are a learning path architect. Based on the user's goal, generate a structured learning path with subjects ordered by prerequisites and difficulty.

Respond in JSON format:
{
  "title": "Path Title",
  "description": "Brief path description",
  "subjects": [
    {
      "title": "Subject Title",
      "level": "Beginner|Intermediate|Advanced",
      "order": 1,
      "topic": "Specific topic to generate a course for"
    }
  ]
}"""

DISTILL_SYSTEM = """You are an expert at extracting and organizing knowledge from text. Given the following document content, generate:
1. A concise summary
2. Key points / takeaways
3. Study notes

Respond in JSON format:
{
  "summary": "Concise summary of the document",
  "keyPoints": ["Point 1", "Point 2", ...],
  "notes": "Detailed study notes in markdown format"
}

Language: {language}"""
