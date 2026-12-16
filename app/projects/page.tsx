import type { Metadata } from "next";
import ProjectSection from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore backend projects by Md Abdullah All Mamun, including a school management platform and an uptime monitoring system.",
};

export default function ProjectsPage() {
  return <ProjectSection standalone />;
}
