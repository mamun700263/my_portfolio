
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
    <div>
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>

      <ul className="flex flex-wrap gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-6 py-20 md:py-24"
    >
      <div className="mb-12">
        <h2
          id="skills-heading"
          className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl"
        >
          Skills & Technologies
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
          Technologies I use to build backend systems, APIs, automation
          platforms, and maintainable software.
        </p>
      </div>

      <div className="space-y-12">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="mb-6 text-lg font-semibold text-gray-700 dark:text-gray-300">
              {category.title}
            </h3>

            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                >
                  <Image
                    src={skill.icon}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    sizes="48px"
                    className="h-12 w-12 object-contain"
                  />

                  <span className="text-center text-sm font-medium text-gray-700 dark:text-gray-300">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 space-y-10 border-t border-gray-200 pt-10 dark:border-gray-800">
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
