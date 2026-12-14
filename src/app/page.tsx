import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Skills } from "@/components/skills";
import { Works } from "@/components/works";
import { Achievements } from "@/components/achievements";
import { Scholarships } from "@/components/scholarships";
import { Certifications } from "@/components/certifications";
import { Experience } from "@/components/experience";
import { Organizations } from "@/components/organizations";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-white pt-16">
      <Hero />
      <div className="relative z-10 bg-white rounded-t-[32px] sm:rounded-t-[40px] md:rounded-t-[48px] shadow-[0_-12px_24px_rgba(0,0,0,0.05)] border-t border-neutral-200">
        <Intro />
        <Skills />
        <Works />
        <Achievements />
        <Scholarships />
        <Certifications />
        <Experience />
        <Organizations />
        <Contact />
      </div>
    </main>
  );
}
