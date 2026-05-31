"use client";

import { Navbar } from "@/components/navbar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Plus } from "lucide-react";

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
              <p className="mt-2 text-muted-foreground">
                Manage and continue your AI-generated courses.
              </p>
            </div>
            <Button asChild>
              <Link href="/course/new">
                <Plus className="mr-2 h-4 w-4" />
                New Course
              </Link>
            </Button>
          </div>

          {/* Empty state */}
          <div className="mt-16 flex flex-col items-center justify-center text-center">
            <div className="rounded-full bg-muted p-6">
              <BookOpen className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="mt-6 text-lg font-semibold">No courses yet</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Generate your first AI-powered course by specifying a topic you want to learn.
            </p>
            <Button asChild className="mt-6">
              <Link href="/course/new">Generate Your First Course</Link>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
