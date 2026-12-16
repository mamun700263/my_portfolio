
"use client";

import { useState } from "react";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiCalendar,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

import EmailForm from "../email/email";
import BookingModal from "../BookingModal";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/mamun700263",
    icon: FiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/md-abdullah-all-mamun",
    icon: FiLinkedin,
  },
  {
    label: "X",
    href: "https://x.com/MAMUN700263",
    icon: FaXTwitter,
  },
];

const baseLinkClass =
  "flex min-h-11 items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]";

export default function ContactSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [showBooking, setShowBooking] = useState(false);
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <div className="mb-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
          Start a conversation
        </p>
        <Heading
          id="contact-heading"
          className="text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl"
        >
          Have a good problem?
        </Heading>

        <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
          I&apos;m always glad to talk about thoughtful engineering, backend
          opportunities, or a project that needs a reliable system behind it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <p className="mb-6 text-sm font-semibold text-[var(--foreground)]">
            Find me here
          </p>
          <div className="space-y-4">
            <a
              href="mailto:mamun700263@gmail.com"
              className={baseLinkClass}
            >
              <FiMail aria-hidden="true" className="shrink-0 text-lg" />
              <span className="break-all">mamun700263@gmail.com</span>
            </a>

            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={baseLinkClass}
              >
                <Icon aria-hidden="true" className="shrink-0 text-lg" />
                <span>{label}</span>
              </a>
            ))}
          </div>

          <p className="pt-2 text-sm text-[var(--muted)]">
            Based in Chester, England.
          </p>

          <div className="mt-5 border-t border-[var(--border)] pt-6">
            <p className="mb-3 text-sm text-[var(--muted)]">
              Prefer to talk directly? Book a 30-minute call.
            </p>

            <button
              type="button"
              onClick={() => setShowBooking(true)}
              aria-haspopup="dialog"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FiCalendar aria-hidden="true" />
              Book a meeting
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <p className="mb-6 text-sm font-semibold text-[var(--foreground)]">
            Send a message
          </p>
          <EmailForm />
        </div>
      </div>

      {showBooking && (
        <BookingModal onClose={() => setShowBooking(false)} />
      )}
    </section>
  );
}
