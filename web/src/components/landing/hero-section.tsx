import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 sm:pt-32 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4" />
              <span>Powered by GPT · Claude · DeepSeek · Gemini</span>
            </div>
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Your Personal{" "}
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              AI Mentor
            </span>
          </h1>

          <p className="mt-8 text-lg leading-8 text-muted-foreground sm:text-xl">
            Generate personalized courses, get AI tutoring, create mind maps and
            quizzes — master any subject with intelligent, adaptive learning.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link href="/course/new">Start Learning Free</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 px-8 text-base"
            >
              <Link href="/path">Explore Paths</Link>
            </Button>
          </div>
        </div>

        {/* Hero visual - mock UI preview */}
        <div className="mt-20 rounded-2xl border border-border/60 bg-card/50 p-2 shadow-2xl shadow-primary/5 backdrop-blur-sm">
          <div className="rounded-xl bg-card p-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Course preview card */}
              <div className="rounded-lg border border-border/60 bg-muted/30 p-5">
                <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Course
                </div>
                <h3 className="text-base font-semibold">Machine Learning Fundamentals</h3>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    01. Introduction to ML
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    02. Supervised Learning
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                    03. Neural Networks
                  </div>
                </div>
                <div className="mt-4">
                  <div className="h-1.5 w-full rounded-full bg-muted">
                    <div className="h-1.5 w-2/5 rounded-full bg-primary" />
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">40% complete</p>
                </div>
              </div>

              {/* AI Chat preview */}
              <div className="rounded-lg border border-border/60 bg-muted/30 p-5">
                <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  AI Mentor
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg bg-muted/50 p-3 text-sm">
                    Explain backpropagation in simple terms?
                  </div>
                  <div className="rounded-lg bg-primary/10 p-3 text-sm">
                    Think of it like a teacher grading papers backwards.
                    The network looks at its mistakes at the output, then
                    traces back through each layer...
                  </div>
                </div>
              </div>

              {/* Mind map preview */}
              <div className="rounded-lg border border-border/60 bg-muted/30 p-5">
                <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Mind Map
                </div>
                <div className="flex items-center justify-center py-4">
                  <div className="relative">
                    <div className="rounded-md bg-primary/20 px-3 py-1.5 text-xs font-medium">
                      Neural Networks
                    </div>
                    <div className="absolute -bottom-8 -left-12">
                      <div className="h-6 w-px bg-border ml-6" />
                      <div className="rounded-md bg-muted px-2 py-1 text-xs">CNN</div>
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                      <div className="h-6 w-px bg-border ml-3" />
                      <div className="rounded-md bg-muted px-2 py-1 text-xs">RNN</div>
                    </div>
                    <div className="absolute -bottom-8 -right-16">
                      <div className="h-6 w-px bg-border ml-6" />
                      <div className="rounded-md bg-muted px-2 py-1 text-xs">Transformer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
