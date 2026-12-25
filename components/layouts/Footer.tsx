import Link from "next/link";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#skills" },
  { label: "Competitive", href: "/#competitive-programming" },
  { label: "Work", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 sm:px-8 md:grid-cols-[1fr_auto_auto] md:items-start md:gap-16 lg:px-12">
        <div className="max-w-sm">
          <Link href="/" className="text-sm font-semibold text-[var(--foreground)]">
            Md Abdullah All Mamun
          </Link>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            Building dependable backend systems, APIs, and automation for
            products that matter.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Explore
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
            {navigation.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Elsewhere
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href="https://github.com/mamun700263"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/md-abdullah-all-mamun/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--border)]">
        <p className="mx-auto max-w-7xl px-6 py-4 text-xs text-[var(--muted)] sm:px-8 lg:px-12">
          © {new Date().getFullYear()} Md Abdullah All Mamun. Built with care.
        </p>
      </div>
    </footer>
  );
}
