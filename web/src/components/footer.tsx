import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">MentorAI</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Transform your learning journey with AI-powered personalized
              education. From beginner to expert, across any subject.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Product</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/course" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI Courses
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI Mentor
                </Link>
              </li>
              <li>
                <Link href="/path" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Learning Paths
                </Link>
              </li>
              <li>
                <Link href="/distill" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Knowledge Distill
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Learning Paths</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/path" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Frontend Engineer
                </Link>
              </li>
              <li>
                <Link href="/path" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Data Science
                </Link>
              </li>
              <li>
                <Link href="/path" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Machine Learning
                </Link>
              </li>
              <li>
                <Link href="/path" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Full Stack Dev
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Resources</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} MentorAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
