
export type Skill = {
  name: string;
  icon: string;
  alt: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: "/icons/python.svg",alt: "Python" },
      { name: "C++", icon: "/icons/cpp.png", alt: "C++" },
      { name: "SQL", icon: "/icons/sql.svg", alt: "SQL" },
      { name: "Bash", icon: "/icons/bash.png", alt: "Bash" },
    ],
  },
  {
    title: "Backend Engineering",
    skills: [
      { name: "Django", icon: "/icons/django.svg", alt: "Django" },
      { name: "Django REST Framework", icon: "/icons/django.svg", alt: "Django REST Framework" },
      { name: "FastAPI", icon: "/icons/fastapi.svg", alt: "FastAPI" },
      { name: "Celery", icon: "/icons/Celery.svg", alt: "Celery" },
      { name: "SQLAlchemy", icon: "/icons/sqlalchemy.png", alt: "SQLAlchemy" },
      { name: "REST APIs", icon: "/icons/RestAPI.svg", alt: "REST APIs" },
    ],
  },
  {
    title: "Databases & Infrastructure",
    skills: [
      { name: "PostgreSQL", icon: "/icons/PostgresSQL.svg", alt: "PostgreSQL" },
      { name: "Redis", icon: "/icons/Redis.svg", alt: "Redis" },
      { name: "Docker", icon: "/icons/Docker.svg", alt: "Docker" },
      { name: "Linux", icon: "/icons/linux.png", alt: "Linux" },
    ],
  },
  {
    title: "Automation & Web Scraping",
    skills: [
      { name: "Scrapy", icon: "/icons/scrapy.svg", alt: "Scrapy" },
      { name: "Playwright", icon: "/icons/playwright.svg", alt: "Playwright" },
    ],
  },
  {
    title: "Developer Tools & Frontend",
    skills: [
      { name: "Git", icon: "/icons/git.svg", alt: "Git" },
      { name: "GitHub Actions", icon: "/icons/github-actions.png", alt: "GitHub Actions" },
      { name: "React", icon: "/icons/react.svg", alt: "React" },
      { name: "Next.js", icon: "/icons/nextjs.webp", alt: "Next.js" },
      { name: "Tailwind CSS", icon: "/icons/tailwind.jpeg", alt: "Tailwind CSS" },
    ],
  },
];

export const engineeringCapabilities = [
  "API design",
  "Database design",
  "Authentication & authorization",
  "Concurrency control",
  "Background processing",
  "Automated testing",
  "Code review",
  "CI/CD",
];

export const professionalSkills = [
  "Technical leadership",
  "Mentoring & knowledge sharing",
  "Team coordination",
  "Technical communication",
  "Analytical problem-solving",
  "Project prioritization",
];
