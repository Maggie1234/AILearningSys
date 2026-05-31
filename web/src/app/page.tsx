import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { CourseSection } from "@/components/landing/course-section";
import { MentorSection } from "@/components/landing/mentor-section";
import { CTASection } from "@/components/landing/cta-section";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <CourseSection />
        <MentorSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
