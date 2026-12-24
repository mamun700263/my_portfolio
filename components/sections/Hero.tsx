import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";

const proofPoints = [
  { value: "500+", label: "users" },
  { value: "1,100+", label: "problems solved" },
  { value: "ICPC", label: "Asia Dhaka · UKIEPC" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-12 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:grid-rows-[1fr_auto] md:gap-x-16 md:gap-y-0 md:py-20 lg:px-12"
    >
      {/* 1. Intro (Top on mobile, top-left on desktop) */}
      <div id="hero-intro" className="relative z-10 min-w-0 md:self-end">
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)] sm:text-sm">
          <span className="h-px w-8 bg-[var(--accent)]" />
          Backend engineer · UK
        </p>

        <h1
          id="hero-heading"
          className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl lg:text-7xl"
        >
          You can rely on the systems{" "}
          <span className="text-[var(--accent)]">I build.</span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
          I&apos;m Md Abdullah All Mamun. I build APIs, background workflows, and
          data layers using Python, Django, FastAPI, and PostgreSQL—focused on
          clear architecture and code that holds up under real use.
        </p>
      </div>

      {/* 2. Image (Right after paragraph on mobile, full right column on desktop) */}
      <div
        id="hero-image"
        className="relative mx-auto w-full max-w-md md:col-start-2 md:row-span-2 md:row-start-1 md:ml-auto"
      >
        <div className="absolute -inset-4 rounded-[2rem] border border-[var(--accent)]/20 sm:-inset-6" />
        <div className="absolute -right-3 -top-3 h-24 w-24 rounded-full bg-[var(--accent)]/10 blur-2xl sm:-right-8 sm:-top-8" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/profile_left.png"
            alt="Portrait of Md Abdullah All Mamun"
            fill
            priority
            sizes="(max-width: 767px) 85vw, (max-width: 1279px) 40vw, 460px"
            className="object-cover object-center"
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              Md Abdullah All Mamun
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              BSc Computer Science · 2028
            </p>
          </div>
          <p className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--foreground)]">
            Backend · Systems · APIs
          </p>
        </div>
      </div>

      {/* 3. CTAs & Proof (Bottom on mobile, bottom-left on desktop) */}
      <div id="hero-actions" className="relative z-10 min-w-0 md:self-start">
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center md:mt-9">
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--background)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] sm:px-6"
          >
            Explore my work
            <FiArrowDownRight aria-hidden="true" size={17} />
          </a>
          <a
            href="https://github.com/mamun700263"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-6"
          >
            <FaGithub aria-hidden="true" size={17} />
            GitHub
            <FiArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>

        <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-[var(--border)] pt-6 md:mt-14">
          {proofPoints.map(({ value, label }) => (
            <div key={label} className="pr-3 sm:pr-5">
              <dt className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                {value}
              </dt>
              <dd className="mt-1 text-[11px] leading-4 text-[var(--muted)] sm:text-xs">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}