"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { generateLearningPath } from "@/lib/api";
import { Route, Loader2, Sparkles, BookOpen } from "lucide-react";
import Link from "next/link";

export default function LearningPathPage() {
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [path, setPath] = useState<any>(null);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!goal.trim()) return;
    setLoading(true);
    setError("");
    setPath(null);

    try {
      const result = await generateLearningPath({ goal: goal.trim() });
      setPath(result);
    } catch {
      setError("Failed to generate learning path. Make sure the AI service is running.");
    } finally {
      setLoading(false);
    }
  };

  const EXAMPLE_GOALS = [
    "Become a Frontend Engineer",
    "Learn Machine Learning",
    "Master Data Science with Python",
    "Become a Full Stack Developer",
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Learning Path Planner
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Set your learning goal and AI will create a structured path for you.
            </p>
          </div>

          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Your Learning Goal</label>
                <Input
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., Become a Machine Learning Engineer"
                  className="mt-1.5"
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {EXAMPLE_GOALS.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className="rounded-full border border-border/60 px-3 py-1 text-xs transition-colors hover:bg-muted"
                  >
                    {g}
                  </button>
                ))}
              </div>

              <Button
                onClick={handleGenerate}
                disabled={loading || !goal.trim()}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Planning Path...
                  </>
                ) : (
                  <>
                    <Route className="mr-2 h-4 w-4" />
                    Generate Learning Path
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

          {path && (
            <div className="mt-10">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">{path.title}</h2>
                <p className="mt-2 text-muted-foreground">{path.description}</p>
              </div>

              <div className="relative space-y-4">
                {/* Timeline line */}
                <div className="absolute left-[19px] top-4 bottom-4 w-px bg-border" />

                {path.subjects?.map((subject: any, idx: number) => (
                  <Card key={idx} className="relative ml-10 p-5">
                    {/* Timeline dot */}
                    <div className="absolute -left-[29px] top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background text-xs font-bold text-primary">
                      {idx + 1}
                    </div>

                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{subject.title}</h3>
                        <div className="mt-1 flex items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                              subject.level === "Beginner"
                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                : subject.level === "Intermediate"
                                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                            }`}
                          >
                            {subject.level}
                          </span>
                        </div>
                      </div>
                      <Button asChild size="sm" variant="outline">
                        <Link
                          href={`/course/new?topic=${encodeURIComponent(subject.topic || subject.title)}`}
                        >
                          <BookOpen className="mr-1.5 h-3.5 w-3.5" />
                          Start
                        </Link>
                      </Button>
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
