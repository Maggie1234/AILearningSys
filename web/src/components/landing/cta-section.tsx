import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-20 text-center shadow-2xl sm:px-16">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-24 left-1/2 h-48 w-[500px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 left-1/4 h-48 w-[400px] rounded-full bg-white/5 blur-3xl" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Start Learning with AI Today
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/80">
            Create personalized courses, get AI tutoring, and track your progress.
            No credit card required.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-12 px-8 text-base"
            >
              <Link href="/course/new">Get Started Free</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-primary-foreground/60 bg-transparent px-8 text-base text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/path">Browse Learning Paths</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
