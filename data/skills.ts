
export type Skill = {
  name: string;
  icon: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "C++", icon: "/icons/cpp.png" },
      { name: "SQL", icon: "/icons/sql.svg" },
      { name: "Bash", icon: "/icons/bash.png" },
    ],
  },
  {
    title: "Backend Engineering",
    skills: [
      { name: "Django", icon: "/icons/django.svg" },
      { name: "Django REST Framework", icon: "/icons/django.svg" },
      { name: "FastAPI", icon: "/icons/fastapi.svg" },
      { name: "Celery", icon: "/icons/Celery.svg" },
      { name: "SQLAlchemy", icon: "/icons/sqlalchemy.png" },
      { name: "REST APIs", icon: "/icons/RestAPI.svg" },
    ],
  },
  {
    title: "Databases & Infrastructure",
    skills: [
      { name: "PostgreSQL", icon: "/icons/PostgresSQL.svg" },
      { name: "Redis", icon: "/icons/Redis.svg" },
      { name: "Docker", icon: "/icons/Docker.svg" },
      { name: "Linux", icon: "/icons/linux.png" },
    ],
  },
  {
    title: "Automation & Web Scraping",
    skills: [
      { name: "Scrapy", icon: "/icons/scrapy.svg" },
      { name: "Playwright", icon: "/icons/playwright.svg" },
    ],
  },
  {
    title: "Developer Tools & Frontend",
    skills: [
      { name: "Git", icon: "/icons/git.svg" },
      { name: "GitHub Actions", icon: "/icons/github-actions.png" },
      { name: "React", icon: "/icons/react.svg" },
      { name: "Next.js", icon: "/icons/nextjs.webp" },
      { name: "Tailwind CSS", icon: "/icons/tailwind.jpeg" },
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
