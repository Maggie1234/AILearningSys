"use client";

import { BookOpen, Brain, MessageSquare, Route, Map, HelpCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const features = [
  {
    id: "generate",
    label: "Generate",
    icon: BookOpen,
    title: "AI Course Generation",
    description:
      "Specify any topic. AI constructs a personalized, multi-chapter curriculum with interactive lessons and progress tracking.",
    highlights: [
      "Multi-chapter structured courses",
      "Adaptive difficulty levels",
      "LaTeX & code support",
      "Progress tracking",
    ],
  },
  {
    id: "mentor",
    label: "AI Mentor",
    icon: MessageSquare,
    title: "AI Tutor That Teaches",
    description:
      "A dialogue engine designed not just to answer, but to teach. It understands your course context and guides you step by step.",
    highlights: [
      "Context-aware conversations",
      "Multiple AI models",
      "Explain, exemplify, quiz",
      "Streaming responses",
    ],
  },
  {
    id: "path",
    label: "Paths",
    icon: Route,
    title: "Learning Path Planning",
    description:
      "Set your learning goal and AI generates a structured path with subjects ordered by difficulty and prerequisites.",
    highlights: [
      "Goal-based planning",
      "Prerequisite ordering",
      "Difficulty progression",
      "One-click course creation",
    ],
  },
  {
    id: "mindmap",
    label: "Mind Maps",
    icon: Map,
    title: "Visual Knowledge Maps",
    description:
      "Transform course content into interactive mind maps for better understanding and review of complex topics.",
    highlights: [
      "Auto-generated from content",
      "Interactive & zoomable",
      "Export as image",
      "Hierarchical structure",
    ],
  },
  {
    id: "quiz",
    label: "Quizzes",
    icon: HelpCircle,
    title: "Smart Quiz Generation",
    description:
      "AI generates quizzes from your course content with instant feedback and detailed explanations.",
    highlights: [
      "Multiple question types",
      "Instant feedback",
      "Detailed explanations",
      "Spaced repetition",
    ],
  },
  {
    id: "distill",
    label: "Distill",
    icon: Brain,
    title: "Knowledge Distillation",
    description:
      "Upload PDFs or text documents. AI transforms them into structured summaries, notes, mind maps, and quizzes.",
    highlights: [
      "PDF & text support",
      "Auto summarization",
      "Key point extraction",
      "Generate study materials",
    ],
  },
];

export function FeaturesSection() {
  return (
    <section className="border-t border-border/40 bg-muted/20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Choose the right tool for your learning
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Six AI-powered tools designed to accelerate every aspect of your learning journey.
          </p>
        </div>

        <Tabs defaultValue="generate" className="mt-16">
          <TabsList className="mx-auto flex w-fit flex-wrap gap-1 bg-muted/50 p-1">
            {features.map((feature) => (
              <TabsTrigger
                key={feature.id}
                value={feature.id}
                className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <feature.icon className="h-4 w-4" />
                {feature.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {features.map((feature) => (
            <TabsContent key={feature.id} value={feature.id} className="mt-12">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                  <ul className="mt-8 space-y-3">
                    {feature.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 bg-card p-8 shadow-lg">
                  <div className="flex items-center justify-center py-12 text-muted-foreground">
                    <feature.icon className="h-24 w-24 opacity-20" />
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
