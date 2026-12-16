import type { Metadata } from "next";
import SkillSection from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Backend engineering skills and tools used by Md Abdullah All Mamun: Python, Django, FastAPI, PostgreSQL, Redis, Docker, and more.",
};

export default function SkillsPage() {
  return <SkillSection standalone />;
}
