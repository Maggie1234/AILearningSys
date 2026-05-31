"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <BookOpen className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-tight">MentorAI</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/course"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Courses
          </Link>
          <Link
            href="/chat"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            AI Mentor
          </Link>
          <Link
            href="/path"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Learning Paths
          </Link>
          <Link
            href="/distill"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Distill
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button asChild>
            <Link href="/course/new">Get Started</Link>
          </Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border/40 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link href="/course" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
              Courses
            </Link>
            <Link href="/chat" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
              AI Mentor
            </Link>
            <Link href="/path" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
              Learning Paths
            </Link>
            <Link href="/distill" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
              Distill
            </Link>
            <div className="flex items-center gap-3 pt-2">
              <ThemeToggle />
              <Button asChild size="sm">
                <Link href="/course/new">Get Started</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
