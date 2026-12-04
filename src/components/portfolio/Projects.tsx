import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

import { PROJECTS, MORE_PROJECTS } from "./projectData";

const FILTERS = ["All", "Web", "Mobile", "Research"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [showMore, setShowMore] = useState(false);
  const list = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          description="A selection of projects across web, mobile, and research work."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm transition-all ${
                filter === f
                  ? "bg-gradient-brand text-primary-foreground shadow-[var(--shadow-glow)]"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl glass transition-all hover:-translate-y-1 hover:glow-ring"
              >
                <div
                  className={`relative h-24 sm:h-28 overflow-hidden bg-gradient-to-br ${p.gradient}`}
                >
                  <div className="absolute inset-0 bg-grid opacity-50" />
                  <div className="absolute inset-0 grid place-items-center text-4xl opacity-90 transition-transform duration-700 group-hover:scale-110">
                    {p.emoji}
                  </div>
                  <div className="absolute left-3 top-3 rounded-full glass-strong px-2.5 py-1 text-xs">
                    {p.category}
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>

                  <ul className="mt-3 grid grid-cols-2 gap-1.5 text-xs text-muted-foreground">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-gradient-brand" /> {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.demoLabel ?? "Live Demo"} for ${p.title} (opens in a new tab)`}
                      className="mt-3 inline-flex items-center rounded-lg bg-gradient-brand px-3 py-1.5 text-xs text-primary-foreground transition-transform hover:scale-105"
                    >
                      {p.demoLabel ?? "Live Demo"}
                    </a>
                  )}
                  {p.source && (
                    <a
                      href={p.source}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg glass px-3 py-1.5 text-xs transition-colors hover:bg-white/10"
                    >
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowMore((value) => !value)}
            aria-expanded={showMore}
            aria-controls="more-projects"
            className="rounded-xl bg-gradient-brand px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            {showMore ? "Show Fewer Projects" : "More Projects (" + MORE_PROJECTS.length + ")"}
          </button>
        </div>

        {showMore && (
          <div id="more-projects" className="mt-10">
            <h3 className="font-display text-2xl font-semibold">More GitHub Projects</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              More projects from my GitHub. Their source repositories are private.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MORE_PROJECTS.map((p) => (
                <article key={p.title} className="rounded-2xl glass p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-lg font-semibold">{p.title}</h4>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs text-muted-foreground">
                      {p.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
