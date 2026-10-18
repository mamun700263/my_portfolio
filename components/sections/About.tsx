
const codingProfiles = [
  {
    name: "GeeksForGeeks",
    href: "https://www.geeksforgeeks.org/user/mamun700263/",
  },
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
  { label: "Primary Focus", value: "Backend Engineering" },
  { label: "Core Stack", value: "Python · Django · FastAPI" },
  { label: "Problem Solving", value: "1,100+ DSA Problems" },
  { label: "Education", value: "BSc Computer Science" },
  { label: "Competitive Programming", value: "ICPC Dhaka Regional 2024" },
  { label: "Technical Leadership", value: "Wrexham's First ICPC Team" },
];

const emphasisClass = "font-semibold text-gray-900 dark:text-white";

const linkClass =
  "text-gray-900 underline decoration-gray-400 underline-offset-4 hover:decoration-current dark:text-white";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-6 py-20 md:py-24"
    >
      <div className="max-w-4xl">
        <h2
          id="about-heading"
          className="mb-8 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl"
        >
          About Me
        </h2>

        <div className="space-y-6 text-base leading-relaxed text-gray-600 dark:text-gray-300 md:text-lg">
          <p>
            I’m a Computer Science student at{" "}
            <strong className={emphasisClass}>Wrexham University</strong>{" "}
            and a backend engineer focused on Python, Django, FastAPI,
            PostgreSQL, Redis, and Docker.
          </p>

          <p>
            I build{" "}
            <strong className={emphasisClass}>
              reliable, maintainable backend systems
            </strong>{" "}
            for real-world problems. My work includes a school management
            platform used by 500+ students, teachers, and staff, and TavDev
            Monitor, an uptime monitoring platform with background workers,
            authentication, and concurrency-safe quota management.
          </p>

          <p>
            I’ve solved more than 1,100 DSA problems across{" "}
            {codingProfiles.map((profile, index) => (
              <span key={profile.name}>
                {index > 0 &&
                  (index === codingProfiles.length - 1 ? ", and " : ", ")}
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {profile.name}
                </a>
              </span>
            ))}
            . I represented CCN University of Science and Technology at the
            2024 ICPC Dhaka Regional.
          </p>

          <p>
            At Wrexham University, I took the initiative to organise and
            lead its first-ever ICPC team and participated in UKIEPC 2026.
            Beyond competitive programming, I lead backend development,
            review code, coordinate with developers, and mentor teammates
            in backend engineering and testing.
          </p>

          <p>
            My current focus is{" "}
            <strong className={emphasisClass}>
              backend architecture, systems engineering, and algorithms
            </strong>
            . I’m looking for opportunities to contribute to production
            software, take ownership of technical challenges, and grow
            through demanding engineering work.
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 border-t border-gray-200 pt-8 dark:border-gray-800 sm:grid-cols-2 md:grid-cols-3">
          {highlights.map(({ label, value }) => (
            <div key={label}>
              <dt className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                {label}
              </dt>
              <dd className="font-medium text-gray-900 dark:text-white">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
