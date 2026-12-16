import type { Metadata } from "next";
import AboutSection from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Md Abdullah All Mamun, a Computer Science student and backend engineer focused on Python, APIs, and reliable systems.",
};

export default function AboutPage() {
  return <AboutSection standalone />;
}