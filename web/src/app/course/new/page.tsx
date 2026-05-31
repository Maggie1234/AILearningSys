"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { generateCourseOutline } from "@/lib/api";
import { BookOpen, Loader2, Sparkles } from "lucide-react";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "zh", label: "中文" },
];

export default function NewCoursePage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("Intermediate");
  const [language, setLanguage] = useState("en");
  const [numChapters, setNumChapters] = useState(5);
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState<any>(null);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setCourse(null);

    try {
      const result = await generateCourseOutline({
        topic: topic.trim(),
        level,
        language,
        num_chapters: numChapters,
      });
      setCourse(result);
    } catch (err) {
      setError("Failed to generate course. Make sure the AI service is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Generate AI Course
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Enter any topic and AI will create a structured curriculum for you.
            </p>
          </div>

          {/* Input form */}
          <Card className="p-6">
            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium">Topic</label>
                <Input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Machine Learning, React Development, Quantum Physics..."
                  className="mt-1.5"
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-sm font-medium">Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Chapters</label>
                  <Input
                    type="number"
                    min={2}
                    max={15}
                    value={numChapters}
                    onChange={(e) => setNumChapters(Number(e.target.value))}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Course...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Course
                  </>
                )}
              </Button>
            </div>
          </Card>

          {error && (
            <div className="mt-6 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
              {error}
            </div>
          )}

          {/* Generated course outline */}
          {course && (
            <div className="mt-10">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">{course.title}</h2>
                <p className="mt-2 text-muted-foreground">{course.description}</p>
              </div>

              <div className="space-y-4">
                {course.chapters?.map((chapter: any, idx: number) => (
                  <Card key={idx} className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{chapter.title}</h3>
                        {chapter.lessons && (
                          <ul className="mt-3 space-y-1.5">
                            {chapter.lessons.map((lesson: any, lidx: number) => (
                              <li
                                key={lidx}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                              >
                                <BookOpen className="h-3.5 w-3.5" />
                                <span>{lesson.title}</span>
                                {lesson.duration && (
                                  <span className="ml-auto text-xs opacity-60">
                                    {lesson.duration}
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
