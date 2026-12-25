import { FiArrowUpRight } from "react-icons/fi";

const achievements = [
  {
    year: "2026",
    title: "UKIEPC",
    detail:
      "Participated in UKIEPC 2026 and initiated Wrexham University's first ICPC team.",
  },
  {
    year: "2024",
    title: "ICPC Asia Dhaka Regional",
    detail:
      "Competed in the ICPC Asia Dhaka Regional at Daffodil International University, representing Comilla University.",
  },
  {
    year: "2024",
    title: "Comilla University IT Fest",
    detail:
      "Represented CCN University of Science and Technology at the Comilla University IT Fest Programming Contest on 14 November 2024.",
  },
  {
    year: "2024",
    title: "BAIUST Junior IUPC 2.0",
    detail:
      "Competed in the individual BAIUST Junior Inter-University Programming Contest 2.0, also representing Cumilla-area students from CCN University.",
  },
  {
    year: "Club Contest",
    title: "3rd Place in the Club Programming Contest",
    detail:
      "Finished third in the CCN University club programming contest. I was also the goalkeeper for the champion football team and received medals in both programming and football.",
  },
];

export default function CompetitiveProgrammingSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="competitive-programming"
      aria-labelledby="competitive-programming-heading"
      className="border-y border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Competitive programming
            </p>
            <Heading
              id="competitive-programming-heading"
              className="text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl"
            >
              Competing. Collaborating. Building teams.
            </Heading>
          </div>
          <p className="max-w-lg leading-7 text-[var(--muted)]">
            Algorithmic problem solving has shaped how I approach unfamiliar
            systems: break them down, prove the approach, and execute under pressure.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <article
              key={achievement.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5 transition-colors hover:border-[var(--accent)]/50 sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {achievement.year}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[var(--foreground)]">
                {achievement.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)] sm:text-base">
                {achievement.detail}
              </p>
            </article>
          ))}
        </div>

        <a
          href="https://www.linkedin.com/in/md-abdullah-all-mamun"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          Read more on LinkedIn
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
