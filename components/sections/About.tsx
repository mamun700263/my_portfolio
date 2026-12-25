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
  { label: "Currently", value: "BSc Computer Science (Level 5)" },
  { label: "University", value: "Wrexham University, UK" },
  { label: "Focus", value: "Backend engineering" },
  { label: "Initiative", value: "Co-founder, TAV DEV" },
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
            <span className="text-[var(--muted)]">Clear ownership.</span>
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
            I&apos;m a Computer Science undergraduate at{" "}
            <strong className="font-medium text-[var(--foreground)]">
              Wrexham University
            </strong>
            , currently in my second year. Most of my work sits on the
            backend—designing APIs, background workflows, and databases that
            stay predictable under real use.
          </p>
          <p>
            I contributed to a school management platform used by{" "}
            <strong className="font-medium text-[var(--accent)]">
              500+ students, teachers, and staff
            </strong>
            , and built an uptime monitor with background workers and
            concurrency-safe quota handling. Through{" "}
            <strong className="font-medium text-[var(--foreground)]">
              TAV DEV
            </strong>
            , a small development initiative I co-founded, I also work directly
            with clients—gathering requirements, managing delivery, and stepping
            into frontend work when a project needs it.
          </p>
          <p>
            I spend a lot of my spare time solving algorithmic problems—over
            1,100 so far—and compete across ICPC events, while helping build
            a programming team community at Wrexham University.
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