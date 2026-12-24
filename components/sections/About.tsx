import { FiArrowUpRight } from "react-icons/fi";

const codingProfiles = [
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/mamun700263/",
  },
  {
    name: "Codeforces",
    href: "https://codeforces.com/profile/mamun700263",
  },
  {
    name: "CodeChef",
    href: "https://www.codechef.com/users/mamun700263",
  },
];

const highlights = [
  { label: "Currently", value: "BSc Computer Science" },
  { label: "University", value: "Wrexham University" },
  { label: "Speciality", value: "Backend engineering" },
  { label: "Competition", value: "ICPC Dhaka Regional 2024" },
];

export default function AboutSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:gap-20 md:py-28 lg:px-12">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            A little about me
          </p>
          <Heading
            id="about-heading"
            className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl"
          >
            Practical engineering.{" "}
            <span className="text-[var(--muted)]">Curious by nature.</span>
          </Heading>
          <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--border)] pt-6">
            {highlights.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  {label}
                </dt>
                <dd className="mt-2 text-sm font-medium leading-5 text-[var(--foreground)]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="max-w-3xl space-y-5 text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
          <p>
            I&apos;m a Computer Science student at{" "}
            <strong className="font-medium text-[var(--foreground)]">
              Wrexham University
            </strong>{" "}
            and a backend engineer focused on Python, Django, FastAPI,
            PostgreSQL, Redis, and Docker.
          </p>
          <p>
            I care about software that holds up in the real world: clear APIs,
            predictable data, and systems people can depend on. I helped build
            a school platform used by{" "}
            <strong className="font-medium text-[var(--accent)]">
              500+ students, teachers, and staff
            </strong>{" "}
            and an uptime monitor with background workers and concurrency-safe
            quota management.
          </p>
          <p>
            Outside product work, I&apos;ve solved 1,100+ algorithm problems
            and represented my university at ICPC. I also helped organise
            Wrexham&apos;s first ICPC team and enjoy sharing what I learn with
            other engineers.
          </p>
          <a
            href="https://www.linkedin.com/in/md-abdullah-all-mamun"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
          >
            Connect on LinkedIn
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <ul
            aria-label="Competitive programming profiles"
            className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 text-sm"
          >
            {codingProfiles.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--muted)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--accent)]"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
