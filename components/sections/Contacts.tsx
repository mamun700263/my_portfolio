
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
  "flex items-center gap-3 text-gray-600 transition-colors hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 dark:text-gray-300 dark:hover:text-white dark:focus-visible:ring-offset-gray-950";

export default function ContactSection() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <div className="mb-12">
        <h2
          id="contact-heading"
          className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl"
        >
          Contact
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
          Interested in discussing a software project, an engineering
          opportunity, or connecting professionally? Feel free to reach out.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="space-y-6">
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

          <p className="pt-2 text-sm text-gray-500 dark:text-gray-400">
            Based in Chester, England.
          </p>

          <div className="border-t border-gray-200 pt-6 dark:border-gray-800">
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
              Prefer to talk directly? Book a 30-minute call.
            </p>

            <button
              type="button"
              onClick={() => setShowBooking(true)}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-900 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-gray-700 dark:text-white dark:hover:bg-gray-900"
            >
              <FiCalendar aria-hidden="true" />
              Book a meeting
            </button>
          </div>
        </div>

        <EmailForm />
      </div>

      {showBooking && (
        <BookingModal onClose={() => setShowBooking(false)} />
      )}
    </section>
  );
}
