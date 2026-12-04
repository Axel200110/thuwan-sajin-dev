import { motion } from "framer-motion";
import { Code2, Github, GitFork, Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { PROJECTS } from "./projectData";
import { demoContributionRows, portfolioRepoStats, sampleProfileStats } from "./githubActivity";

const profile = "https://github.com/Axel200110";

const publicRepositories = [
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
    name: "thuwan-sajin-dev",
    description: "Source code for this developer portfolio.",
    language: "TypeScript",
    ...portfolioRepoStats,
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
  "bg-emerald-900/60",
  "bg-emerald-700/65",
  "bg-emerald-600/85",
  "bg-emerald-500",
];

const privateProjectTitles = new Set([
  "Study Buddy",
  "GPA Tracker Premium",
  "Attendly",
  "MindVault AI",
]);
const privateProjects = PROJECTS.filter((project) => privateProjectTitles.has(project.title));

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
          description="My GitHub profile, portfolio source, and selected private projects."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl glass p-4 sm:p-5">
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
              {sampleProfileStats.map(({ label, value }) => (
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
          </div>
          <div className="min-w-0 rounded-2xl glass p-4 sm:p-5 md:col-span-2">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">Contributions</h3>
            </div>
            <div className="overflow-x-auto pb-2">
              <div
                className="grid gap-0.5 sm:gap-1"
                style={{
                  gridTemplateColumns: `repeat(${demoContributionRows[0].length}, minmax(0, 1fr))`,
                }}
                aria-hidden="true"
              >
                {demoContributionRows.flatMap((row, day) =>
                  Array.from(row, (level, week) => (
                    <span
                      key={`${week}-${day}`}
                      className={`aspect-square rounded-[2px] ${activityColors[Number(level)] ?? ""}`}
                    />
                  )),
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
            <article key={project.title} className="rounded-2xl glass p-4">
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
        <h3 className="mt-8 font-display text-xl font-semibold">Public Repositories</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {publicRepositories.map((repo) => (
            <motion.a
              key={repo.name}
              href={`${profile}/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="block rounded-2xl glass p-4 transition-all hover:-translate-y-0.5 hover:glow-ring"
            >
              <h4 className="flex items-center gap-2 text-sm font-semibold">
                <Code2 aria-hidden="true" className="h-4 w-4 text-[var(--brand-cyan)]" />{" "}
                {repo.name}
              </h4>
              <p className="mt-1 text-sm text-muted-foreground">{repo.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span>{repo.language}</span>
                <Counts stars={repo.stars} forks={repo.forks} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
