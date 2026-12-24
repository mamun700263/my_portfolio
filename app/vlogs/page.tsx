import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Notes",
  robots: { index: false, follow: true },
};

export default function VlogsPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-start justify-center px-6 py-20 sm:px-8 lg:px-12">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        Field notes
      </p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.05em] text-[var(--foreground)] sm:text-5xl">
        Ideas are better when shared.
      </h1>
      <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">
        I&apos;m collecting notes on backend engineering, systems, and the
        lessons learned while building. In the meantime, take a look at the
        projects I&apos;ve been working on.
      </p>
      <Link
        href="/#projects"
        className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--background)] transition-colors hover:bg-[var(--accent-hover)]"
      >
        Explore selected work
      </Link>
    </section>
  );
}