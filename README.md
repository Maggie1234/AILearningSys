# MentorAI - AI-Powered Learning Platform

An AI-driven learning platform that generates personalized courses, provides AI tutoring, creates mind maps and quizzes, and helps you master any subject.

## Features

- 🎓 **AI Course Generation** — Enter any topic, get a structured multi-chapter curriculum
- 💬 **AI Mentor Chat** — Context-aware tutoring with multiple AI models (GPT/Claude/DeepSeek/Gemini)
- 🗺️ **Learning Path Planning** — Set goals, get structured learning paths with prerequisites
- 🧠 **Mind Map Generation** — Visualize knowledge hierarchies from course content
- ❓ **Quiz Generation** — Auto-generated quizzes with instant feedback
- 📄 **Knowledge Distillation** — Upload PDFs/text, get structured summaries and study notes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + Tailwind CSS + shadcn/ui |
| Backend API | FastAPI (Python) |
| AI Integration | LiteLLM (unified multi-model interface) |
| Database | PostgreSQL + Prisma ORM |
| Styling | Tailwind CSS v4 + shadcn/ui |
| State | Zustand |
| Theme | next-themes (dark/light mode) |

## Getting Started

### Prerequisites

- Node.js 20+
- Python 3.11+
- Docker (for PostgreSQL)
- At least one AI API key (DeepSeek recommended for cost efficiency)

### 1. Start PostgreSQL

```bash
docker-compose up -d
```

### 2. Setup Frontend (Next.js)

```bash
cd web
npm install
npx prisma migrate dev --name init
npm run dev
```

Frontend runs at http://localhost:3000

### 3. Setup AI Service (FastAPI)

```bash
cd ai-service
pip install -r requirements.txt
# Edit .env with your API keys
uvicorn app.main:app --reload
```

AI service runs at http://localhost:8000

### 4. Configure API Keys

Edit `ai-service/.env` and add at least one API key:

```env
DEEPSEEK_API_KEY=your-key-here
# or
OPENAI_API_KEY=your-key-here
# or
ANTHROPIC_API_KEY=your-key-here
```

## Project Structure

```
AILearningSys/
├── web/                    # Next.js frontend + API
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── components/    # React components
│   │   ├── lib/           # Utilities & API client
│   │   └── store/         # Zustand stores
│   └── prisma/            # Database schema
├── ai-service/            # Python FastAPI AI service
│   └── app/
│       ├── routers/       # API endpoints
│       ├── services/      # LLM, PDF parser, prompts
│       └── models/        # Pydantic schemas
└── docker-compose.yml     # PostgreSQL
```

## Development

- Frontend: `cd web && npm run dev`
- AI Service: `cd ai-service && uvicorn app.main:app --reload`
- Database: `docker-compose up -d`

## License

MIT
