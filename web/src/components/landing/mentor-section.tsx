import { MessageSquare } from "lucide-react";

export function MentorSection() {
  return (
    <section className="border-t border-border/40 bg-muted/20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Chat mockup */}
          <div className="order-2 lg:order-1 rounded-2xl border border-border/60 bg-card p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI Mentor</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-green-400" />
                Claude 3.5
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                  I&apos;m confused about recursion. How does the call stack work?
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-muted px-4 py-3 text-sm">
                  <p>Great question! Think of the call stack like a stack of plates:</p>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li>• Each function call adds a new plate on top</li>
                    <li>• The function must finish before its plate is removed</li>
                    <li>• The bottom plate is always your main program</li>
                  </ul>
                  <p className="mt-2">Want me to walk through a specific example?</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="rounded-full border border-border/60 px-3 py-1 text-xs transition-colors hover:bg-muted">
                  Show me an example
                </button>
                <button className="rounded-full border border-border/60 px-3 py-1 text-xs transition-colors hover:bg-muted">
                  Quiz me on this
                </button>
                <button className="rounded-full border border-border/60 px-3 py-1 text-xs transition-colors hover:bg-muted">
                  Explain with diagram
                </button>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <MessageSquare className="h-4 w-4" />
              AI Mentor
            </div>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              AI Mentor That Teaches, Not Just Answers
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              An AI tutor that understands your courses and materials — designed
              to guide your understanding through the Socratic method, analogies,
              and examples. Choose from multiple AI models.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border/60 p-4">
                <div className="text-2xl font-bold">4+</div>
                <div className="text-sm text-muted-foreground">AI Models Available</div>
              </div>
              <div className="rounded-lg border border-border/60 p-4">
                <div className="text-2xl font-bold">∞</div>
                <div className="text-sm text-muted-foreground">Context-Aware Chats</div>
              </div>
              <div className="rounded-lg border border-border/60 p-4">
                <div className="text-2xl font-bold">SSE</div>
                <div className="text-sm text-muted-foreground">Streaming Responses</div>
              </div>
              <div className="rounded-lg border border-border/60 p-4">
                <div className="text-2xl font-bold">📚</div>
                <div className="text-sm text-muted-foreground">Course Context</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
