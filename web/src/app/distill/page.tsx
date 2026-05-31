"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { distillText, distillFile } from "@/lib/api";
import { Brain, Upload, Loader2, FileText } from "lucide-react";

export default function DistillPage() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"text" | "file">("text");

  const handleDistillText = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await distillText({ content: content.trim() });
      setResult(res);
    } catch {
      setError("Failed to distill content. Make sure the AI service is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await distillFile(file);
      setResult(res);
    } catch {
      setError("Failed to process file. Make sure the AI service is running.");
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
              Knowledge Distillation
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Upload documents or paste text. AI extracts structured knowledge instantly.
            </p>
          </div>

          <Card className="p-6">
            {/* Mode toggle */}
            <div className="mb-5 flex gap-2">
              <button
                onClick={() => setMode("text")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  mode === "text"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80"
                }`}
              >
                <FileText className="mr-1.5 inline h-4 w-4" />
                Paste Text
              </button>
              <button
                onClick={() => setMode("file")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  mode === "file"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80"
                }`}
              >
                <Upload className="mr-1.5 inline h-4 w-4" />
                Upload File
              </button>
            </div>

            {mode === "text" ? (
              <div className="space-y-4">
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste your text content here..."
                  className="min-h-[200px]"
                />
                <Button
                  onClick={handleDistillText}
                  disabled={loading || !content.trim()}
                  className="w-full"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-4 w-4" />
                      Distill Knowledge
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border/60 p-12">
                  <Upload className="h-10 w-10 text-muted-foreground" />
                  <p className="mt-4 text-sm text-muted-foreground">
                    Upload a PDF or text file
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.txt,.md"
                    onChange={handleFileUpload}
                    className="mt-4"
                    disabled={loading}
                  />
                </div>
                {loading && (
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing file...
                  </div>
                )}
              </div>
            )}
          </Card>

          {error && (
            <div className="mt-6 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
              {error}
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="mt-10 space-y-6">
              {result.filename && (
                <p className="text-sm text-muted-foreground">
                  Processed: <strong>{result.filename}</strong>
                </p>
              )}

              {result.summary && (
                <Card className="p-5">
                  <h3 className="mb-3 font-semibold">Summary</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {result.summary}
                  </p>
                </Card>
              )}

              {result.keyPoints && (
                <Card className="p-5">
                  <h3 className="mb-3 font-semibold">Key Points</h3>
                  <ul className="space-y-2">
                    {result.keyPoints.map((point: string, idx: number) => (
                      <li key={idx} className="flex gap-2 text-sm">
                        <span className="shrink-0 text-primary">•</span>
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {result.notes && (
                <Card className="p-5">
                  <h3 className="mb-3 font-semibold">Study Notes</h3>
                  <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground">
                    <pre className="whitespace-pre-wrap text-sm">{result.notes}</pre>
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
