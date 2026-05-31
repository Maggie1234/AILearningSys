import { BookOpen } from "lucide-react";

export function CourseSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <BookOpen className="h-4 w-4" />
              Course Generation
            </div>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Generate AI Courses on Any Topic
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Simply specify a topic and our AI constructs a personalized,
              multi-chapter curriculum. Each lesson includes clear explanations,
              code examples, mathematical formulas, and interactive exercises.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Enter your topic</h4>
                  <p className="text-sm text-muted-foreground">
                    Choose any subject — from quantum physics to cooking
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">AI generates your curriculum</h4>
                  <p className="text-sm text-muted-foreground">
                    Structured chapters with progressive difficulty
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Learn at your own pace</h4>
                  <p className="text-sm text-muted-foreground">
                    Track progress, ask questions, generate quizzes
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Course preview mockup */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
              <div className="h-3 w-3 rounded-full bg-green-400/60" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* Sidebar */}
              <div className="col-span-1 rounded-lg bg-muted/50 p-3">
                <div className="text-xs font-semibold mb-3">Chapters</div>
                <div className="space-y-2">
                  <div className="rounded bg-primary/10 px-2 py-1.5 text-xs font-medium">
                    1. Basics
                  </div>
                  <div className="px-2 py-1.5 text-xs text-muted-foreground">
                    2. Variables
                  </div>
                  <div className="px-2 py-1.5 text-xs text-muted-foreground">
                    3. Functions
                  </div>
                  <div className="px-2 py-1.5 text-xs text-muted-foreground">
                    4. Classes
                  </div>
                </div>
              </div>
              {/* Content */}
              <div className="col-span-3 rounded-lg bg-muted/30 p-4">
                <h3 className="text-sm font-bold">Introduction to Python</h3>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-full rounded bg-muted" />
                  <div className="h-2 w-5/6 rounded bg-muted" />
                  <div className="h-2 w-4/6 rounded bg-muted" />
                </div>
                <div className="mt-4 rounded-md bg-zinc-900 p-3">
                  <code className="text-xs text-green-400">
                    print(&quot;Hello, World!&quot;)
                  </code>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-full rounded bg-muted" />
                  <div className="h-2 w-3/4 rounded bg-muted" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
