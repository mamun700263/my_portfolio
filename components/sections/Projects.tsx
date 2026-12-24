import Image from "next/image";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "@/data/projects";

export default function ProjectSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-y border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Selected work
            </p>
            <Heading
              id="projects-heading"
              className="text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl"
            >
              Systems in production
            </Heading>
          </div>
          <p className="max-w-lg leading-7 text-[var(--muted)]">
            A couple of problems I&apos;ve helped solve with thoughtful
            engineering and tools chosen for the job.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]/50"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-black/20">
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
                  Project 0{index + 1}
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                  {project.description}
                </p>

                <ul
                  aria-label={`${project.name} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[var(--border)] px-3 py-1 text-[11px] text-[var(--muted)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--border)] pt-5 text-sm">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-2 font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                  >
                    <FiExternalLink aria-hidden="true" />
                    Visit live project
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      <FiGithub aria-hidden="true" />
                      Source code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}