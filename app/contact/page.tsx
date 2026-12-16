import type { Metadata } from "next";
import ContactSection from "@/components/sections/Contacts";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Md Abdullah All Mamun about backend engineering, software projects, or professional opportunities.",
};

export default function ContactPage() {
  return <ContactSection standalone />;
}
