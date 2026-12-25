import AboutSection from "@/components/sections/About";
import HeroSection from "@/components/sections/Hero";
import SkillsSection from "@/components/sections/Skills";
import ProjectsSection from "@/components/sections/Projects";
import ContactsSection from "@/components/sections/Contacts";
import CompetitiveProgrammingSection from "@/components/sections/CompetitiveProgramming";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <CompetitiveProgrammingSection />
      <ContactsSection />
    </>
  );
}
