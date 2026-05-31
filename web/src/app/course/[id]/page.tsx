"use client";

import { Navbar } from "@/components/navbar";
import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function CourseViewPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-4">
            {/* Sidebar - Chapter nav */}
            <aside className="lg:col-span-1">
              <Card className="sticky top-20 p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Chapters
                </h3>
                <p className="text-sm text-muted-foreground">
                  Course content will appear here after generation.
                </p>
              </Card>
            </aside>

            {/* Main content */}
            <div className="lg:col-span-3">
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground/50" />
                <h2 className="mt-4 text-xl font-semibold">
                  Select a course to view
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Generate a course first, then view its contents here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
