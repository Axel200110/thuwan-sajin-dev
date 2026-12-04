import { motion } from "framer-motion";
import { Code2, Github, GitFork, Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { PROJECTS } from "./projectData";
import { activityStart, contributionRows } from "./githubActivity";

const profile = "https://github.com/Axel200110";

// Public GitHub API snapshot, 4 December 2026.
const repos = [
  {
    name: "AESTHETIC",
    description: "Scoring and ranking prototype for performing arts competitions.",
    language: "JavaScript",
    stars: 0,
    forks: 0,
  },
  {
    name: "NovaPos",
    description: "React and Vite point of sale project.",
    language: "JavaScript",
    stars: 0,
    forks: 0,
  },
  {
    name: "product-site",
    description: "A full stack project with React and Node.js.",
    language: "JavaScript",
    stars: 0,
    forks: 0,
  },
  {
    name: "thuwan-sajin-dev",
    description: "Source code for this developer portfolio.",
    language: "TypeScript",
    stars: 0,
    forks: 0,
  },
];

const languages = [
  { name: "JavaScript", level: 98, color: "bg-amber-400" },
  { name: "TypeScript", level: 97, color: "bg-sky-400" },
  { name: "Python", level: 96, color: "bg-emerald-400" },
  { name: "Java", level: 95, color: "bg-orange-400" },
  { name: "PHP", level: 94, color: "bg-violet-400" },
  { name: "Go", level: 92, color: "bg-cyan-400" },
];

const activityColors = [
  "bg-slate-500/15",
  "bg-blue-900/60",
  "bg-blue-700/65",
  "bg-blue-600/85",
  "bg-blue-500",
];

const profileStats = [
  { value: 17, label: "Public repos" },
  { value: 0, label: "Stars" },
  { value: 0, label: "Followers" },
];

const privateProjectTitles = new Set([
  "Study Buddy",
  "GPA Tracker Premium",
  "Attendly",
  "MindVault AI",
]);
const privateProjects = PROJECTS.filter((project) => privateProjectTitles.has(project.title));

const originalFigures = [
  { name: "student-management-system", stars: 24, forks: 6 },
  { name: "gpa-calculator-app", stars: 18, forks: 3 },
  { name: "elearning-platform", stars: 12, forks: 2 },
  { name: "medalist-recommendation-system", stars: 31, forks: 8 },
];

function Counts({ stars, forks }: { stars: number; forks: number }) {
  return (
    <>
      <span className="inline-flex items-center gap-1">
        <Star aria-hidden="true" className="h-3.5 w-3.5" /> {stars}
        <span className="sr-only"> stars</span>
      </span>
      <span className="inline-flex items-center gap-1">
        <GitFork aria-hidden="true" className="h-3.5 w-3.5" /> {forks}
        <span className="sr-only"> forks</span>
      </span>
    </>
  );
}

export function GithubSection() {
  return (
    <section id="github" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="GitHub"
          title="Open Source Activity"
          description="Selected public repositories and projects with private source code."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl glass p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-brand text-primary-foreground">
                <Github className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">@Axel200110</h3>
                <p className="text-sm text-muted-foreground">Full Stack Developer</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
              {profileStats.map(({ label, value }) => (
                <div key={label} className="flex flex-col-reverse rounded-xl bg-white/5 px-1 py-2">
                  <dt className="text-[11px] text-muted-foreground">{label}</dt>
                  <dd className="font-bold text-gradient">{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={profile}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand px-4 py-2 text-sm text-primary-foreground"
            >
              <Github aria-hidden="true" className="h-4 w-4" /> View profile
            </a>
            <p className="mt-3 text-xs text-muted-foreground">GitHub snapshot · 4 December 2026</p>
          </div>
          <div className="min-w-0 rounded-2xl glass p-6 md:col-span-2">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">Contributions</h3>
              <span className="text-xs text-muted-foreground">
                Last 12 months · 100 contributions
              </span>
            </div>
            <div className="overflow-x-auto pb-2">
              <div
                className="grid min-w-[370px] gap-0.5 lg:gap-1"
                style={{
                  gridTemplateColumns: `repeat(${contributionRows[0].length}, minmax(0, 1fr))`,
                }}
                role="img"
                aria-label="GitHub contribution calendar ending 4 December 2026. Dark to bright blue indicates higher activity."
              >
                {contributionRows.flatMap((row, day) =>
                  Array.from(row, (level, week) => {
                    const date = new Date(activityStart);
                    date.setUTCDate(date.getUTCDate() + week * 7 + day);
                    return (
                      <span
                        key={`${week}-${day}`}
                        title={level === "-" ? undefined : date.toISOString().slice(0, 10)}
                        className={`aspect-square rounded-[2px] ${activityColors[Number(level)] ?? ""}`}
                      />
                    );
                  }),
                )}
              </div>
            </div>
            <h3 className="mt-5 font-semibold">Top Languages</h3>
            <p className="mb-3 mt-1 text-xs text-muted-foreground">Self-assessed skill levels</p>
            <div className="space-y-2">
              {languages.map(({ name, level, color }) => (
                <div key={name}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>{name}</span>
                    <span>{level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full ${color}`} style={{ width: `${level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <h3 className="mt-8 font-display text-xl font-semibold">Private repository projects</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {privateProjects.map((project) => (
            <article key={project.title} className="rounded-2xl glass p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold">
                  <Code2 aria-hidden="true" className="h-4 w-4 text-[var(--brand-cyan)]" />
                  {project.title}
                </h4>
                <span className="rounded-full border border-white/10 px-2 py-1 text-xs text-muted-foreground">
                  Private source
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">{project.tech.join(" · ")}</p>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex rounded-lg bg-gradient-brand px-3 py-1.5 text-xs text-primary-foreground"
                >
                  {project.demoLabel ?? "Live Demo"}
                </a>
              )}
            </article>
          ))}
        </div>
        <h3 className="mt-8 font-display text-xl font-semibold">Public repositories</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <motion.a
              key={repo.name}
              href={`${profile}/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="block rounded-2xl glass p-5 transition-all hover:-translate-y-0.5 hover:glow-ring"
            >
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Code2 className="h-4 w-4 text-[var(--brand-cyan)]" /> {repo.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{repo.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span>{repo.language}</span>
                <Counts stars={repo.stars} forks={repo.forks} />
              </div>
            </motion.a>
          ))}
        </div>
        <details className="mt-4 rounded-2xl glass p-5 text-sm text-muted-foreground">
          <summary className="cursor-pointer">Original layout figures (illustrative)</summary>
          <ul className="mt-3 space-y-2">
            {originalFigures.map((item) => (
              <li key={item.name} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>{item.name}</span>
                <Counts stars={item.stars} forks={item.forks} />
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
