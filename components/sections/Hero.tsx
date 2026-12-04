
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const highlights = [
  "1,100+ DSA Problems Solved",
  "Backend Engineering & Automation",
  "ICPC Asia Dhaka Regional 2024",
  "ICPC UK and Ireland 2026",
];
const actions = [
  {
    label: "GitHub",
    href: "https://github.com/mamun700263",
    icon: FaGithub,
    external: true,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: FiExternalLink,
    external: false,
  },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24"
    >
      <div id="hero-text" className="min-w-0">
        <p className="mb-3 text-sm font-medium tracking-wide text-gray-500 dark:text-gray-400">
          Backend Engineer · Computer Science Student
        </p>

        <h1
          id="hero-heading"
          className="mb-6 text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white md:text-5xl"
        >
          I&apos;m{" "}
          <span className="text-gray-600 dark:text-gray-300">
            Md Abdullah All Mamun
          </span>
        </h1>

        <p className="mb-6 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-300 md:text-xl">
          I build reliable backend systems, production APIs, and automation
          platforms using Python, Django, FastAPI, and modern infrastructure.
        </p>

        <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 md:text-base">
          Available for eligible part-time work during UK university term
          time and full-time work during university vacations, subject to
          visa conditions.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {actions.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {})}
              className={
                "inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors " +
                (label === "GitHub"
                  ? "bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                  : "border border-gray-300 text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800")
              }
            >
              <Icon aria-hidden="true" size={18} />
              {label}
            </a>
          ))}
        </div>

        <ul
          aria-label="Professional highlights"
          className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-500 dark:text-gray-400"
        >
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>

      <div
        id="hero-image"
        className="flex justify-center md:justify-end"
      >
        <div
          className="
            w-64 max-w-full md:w-96
            [mask-image:radial-gradient(ellipse_75%_85%_at_center,black_55%,transparent_100%)]
            [-webkit-mask-image:radial-gradient(ellipse_75%_85%_at_center,black_55%,transparent_100%)]
          "
        >
          <Image
            src="/profile_left.png"
            alt="Portrait of Md Abdullah All Mamun"
            width={400}
            height={400}
            priority
            sizes="(max-width: 767px) 256px, 384px"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
