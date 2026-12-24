
import Image from "next/image";
import {
  skillCategories,
  engineeringCapabilities,
  professionalSkills,
} from "@/data/skills";

function CapabilityGroup({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <h3 className="mb-4 text-base font-semibold text-[var(--foreground)]">
        {title}
      </h3>

      <ul className="flex flex-wrap gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)] sm:text-sm"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            The toolbox
          </p>
          <Heading
            id="skills-heading"
            className="text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl"
          >
            Built for the backend
          </Heading>
        </div>
        <p className="max-w-lg leading-7 text-[var(--muted)]">
          The tools I use to design dependable APIs, automate workflows, and
          make complex systems easier to operate.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <h3 className="mb-5 text-sm font-semibold text-[var(--foreground)]">
              {category.title}
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex min-h-16 min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-3 transition-colors hover:border-[var(--accent)]/40"
                >
                  <Image
                    src={skill.icon}
                    alt={skill.alt}
                    aria-hidden="true"
                    width={28}
                    height={28}
                    sizes="28px"
                    className="h-7 w-7 shrink-0 object-contain"
                  />

                  <span className="text-xs font-medium leading-4 text-[var(--muted)] sm:text-sm">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <CapabilityGroup
          title="Engineering Capabilities"
          items={engineeringCapabilities}
        />

        <CapabilityGroup
          title="Leadership & Collaboration"
          items={professionalSkills}
        />
      </div>
    </section>
  );
}
