"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import BookingModal from "../BookingModal";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#skills" },
  { label: "Competitive", href: "/#competitive-programming" },
  { label: "Work", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  function openBooking() {
    setShowBooking(true);
    setOpen(false);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12"
        >
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-3"
            onClick={() => setOpen(false)}
            aria-label="Md Abdullah All Mamun, home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] text-xs font-bold tracking-tight text-[var(--background)]">
              MM
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-[var(--foreground)]">
                Md Abdullah All Mamun
              </span>
              <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] sm:block">
                Backend engineer
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navigation.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openBooking}
              className="min-h-10 rounded-full border border-[var(--border)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Book a call
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <FiX aria-hidden="true" size={20} /> : <FiMenu aria-hidden="true" size={20} />}
          </button>
        </nav>

        {open && (
          <div
            id="mobile-navigation"
            className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-4 sm:px-8 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navigation.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-[var(--border)] text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {label}
                </Link>
              ))}
              <button
                type="button"
                onClick={openBooking}
                className="mt-4 min-h-11 self-start rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--background)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Book a call
              </button>
            </div>
          </div>
        )}
      </header>

      {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}
    </>
  );
}
