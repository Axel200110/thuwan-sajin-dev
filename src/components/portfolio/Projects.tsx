import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Project = {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  category: "Web" | "Mobile" | "Research";
  gradient: string;
  emoji: string;
  source?: string;
  demoUrl?: string;
  demoLabel?: string;
};

const PROJECTS: Project[] = [
  {
    title: "NexaPOS Pro",
    demoUrl: "/demos/nexapos-offline-demo.mp4",
    demoLabel: "Watch Offline Demo",
    description: "A point-of-sale system that records sales offline and syncs them when the connection returns.",
    tech: ["React", "Electron", "Express", "SQLite"],
    features: ["Offline checkout", "Two-way sync", "Credit settlement", "Refund tracking"],
    category: "Web",
    gradient: "from-sky-500/40 via-blue-500/30 to-indigo-500/40",
    emoji: "🧾",
  },
  {
    title: "Dengue Watch",
    demoUrl: "/demos/dengue-watch-demo.mp4",
    demoLabel: "Watch App Demo",
    description: "A research dashboard comparing historical dengue reports and weekly model forecasts across 26 Sri Lankan reporting areas.",
    tech: ["Python", "scikit-learn", "Expo", "SQLite"],
    features: ["Nine ML models", "Two baselines", "Time-based validation", "Area-level forecasts"],
    category: "Research",
    gradient: "from-fuchsia-500/40 via-purple-500/30 to-violet-500/40",
    emoji: "📊",
  },
  {
    title: "SkillX",
    demoUrl: "https://skillx-8o9.pages.dev",
    description: "An English–Sinhala platform where members find skill-exchange partners, arrange sessions, and chat.",
    tech: ["React Native", "Expo", "Supabase"],
    features: ["Bilingual discovery", "Exchange requests", "Private report attachments", "Moderator dashboard"],
    category: "Mobile",
    gradient: "from-emerald-500/40 via-teal-500/30 to-cyan-500/40",
    emoji: "🤝",
  },
  {
    title: "Study Buddy",
    demoUrl: "/demos/study-buddy-demo.mp4",
    demoLabel: "Watch App Demo",
    description: "An Android study assistant that turns lecture PDFs into summaries with page references, quizzes, and flashcards.",
    tech: ["Expo", "FastAPI", "Firestore", "Gemini"],
    features: ["PDF questions", "Page references", "Saved study packs", "Quiz progress"],
    category: "Mobile",
    gradient: "from-rose-500/40 via-orange-500/30 to-amber-500/40",
    emoji: "📖",
  },
  {
    title: "Serendib Trails",
    demoUrl: "http://16.192.221.157:5000/",
    description: "A Sri Lankan discovery platform for finding venues, ordering food, and booking rooms.",
    tech: ["React", "Express", "MongoDB", "Leaflet"],
    features: ["Venue maps", "Room bookings", "Merchant order management", "Notification preferences"],
    category: "Web",
    gradient: "from-cyan-500/40 via-sky-500/30 to-blue-500/40",
    emoji: "🗺️",
  },
  {
    title: "EduNova AI Pro",
    demoUrl: "https://edunova-ai-pro-thuwans-projects.vercel.app",
    description: "A learning platform where institutes manage courses and students access lessons on web and mobile.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Expo"],
    features: ["Institute enrollment", "Email verification", "Course materials", "Document-based AI tutor"],
    category: "Web",
    gradient: "from-violet-500/40 via-fuchsia-500/30 to-pink-500/40",
    emoji: "🎒",
  },
  {
    title: "GPA Tracker Premium",
    demoUrl: "/demos/gpa-tracker-demo.mp4",
    demoLabel: "Watch App Demo",
    description: "A mobile GPA tracker and research project comparing three classifiers on 100 simulated student profiles.",
    tech: ["React Native", "Firestore", "Python", "scikit-learn"],
    features: ["Semester GPA forecasts", "Study-note analysis", "Classifier comparison", "Feature importance"],
    category: "Research",
    gradient: "from-sky-500/40 via-blue-500/30 to-indigo-500/40",
    emoji: "📈",
  },
  {
    title: "AESTHETIC",
    demoUrl: "https://chipper-dusk-5e5d36.netlify.app",
    description: "A scoring prototype for Sri Lankan performing arts competitions that examines consistency across judges’ ratings.",
    tech: ["JavaScript", "Chart.js", "Supabase"],
    features: ["Weighted criteria", "Performer rankings", "Judge consistency", "Event management"],
    category: "Research",
    gradient: "from-fuchsia-500/40 via-purple-500/30 to-violet-500/40",
    emoji: "🏅",
    source: "https://github.com/Axel200110/AESTHETIC",
  },
  {
    title: "Attendly",
    demoUrl: "https://attendly-bcy.pages.dev/",
    demoLabel: "Explore Web Demo",
    description: "A smart attendance app with an Android experience and a responsive teacher web dashboard.",
    tech: ["Expo", "TypeScript", "Supabase", "Cloudflare Pages"],
    features: ["QR attendance", "Teacher and student views", "Class schedules", "CSV reports"],
    category: "Web",
    gradient: "from-sky-500/40 via-blue-500/30 to-indigo-500/40",
    emoji: "🎓",
  },
  {
    title: "MindVault AI",
    demoUrl: "/demos/mindvault-ai-demo.mp4",
    demoLabel: "Watch App Demo",
    description: "An offline-first mobile knowledge vault for notes, documents, voice memos, and study tools.",
    tech: ["React Native", "Expo", "SQLite", "FastAPI", "Gemini"],
    features: ["Note vault", "PDF library", "Voice memos", "Flashcards"],
    category: "Mobile",
    gradient: "from-emerald-500/40 via-teal-500/30 to-cyan-500/40",
    emoji: "📚",
  },
  {
    title: "CineVault",
    demoUrl: "https://cinevault-nine-alpha.vercel.app",
    description: "A movie and TV discovery platform for web and mobile, with TMDb-powered browsing, watchlists, and community reviews.",
    tech: ["Next.js", "Expo", "Supabase", "TMDb"],
    features: ["Movie and TV catalog", "TMDb search", "Personal watchlists", "Comments and reviews"],
    category: "Web",
    gradient: "from-rose-500/40 via-orange-500/30 to-amber-500/40",
    emoji: "🎬",
  },
  {
    title: "MCQ Learning App",
    demoUrl: "/demos/mcq-learning-demo.mp4",
    demoLabel: "Watch App Demo",
    description: "Mobile learning app with subject modules, timed MCQ assessments, and performance history.",
    tech: ["React Native", "Expo"],
    features: [
      "Interactive MCQs",
      "Mobile-friendly UI",
      "Learner-focused flows",
      "Simple navigation",
    ],
    category: "Mobile",
    gradient: "from-cyan-500/40 via-sky-500/30 to-blue-500/40",
    emoji: "🧠",
  },
];

type MoreProject = Pick<Project, "title" | "description" | "tech" | "category">;

const MORE_PROJECTS: MoreProject[] = [
  {
    title: "SpendWise",
    description: "Offline expense tracker with budgets, receipt photos, exports, and an English–Sinhala interface.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "TaskFlow Pro",
    description: "Task manager with recurring tasks, calendar views, a focus timer, and progress analytics.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "SubWatch",
    description: "Subscription tracker with a payment calendar, renewal reminders, and currency-specific analytics.",
    tech: ["React Native", "Supabase"],
    category: "Mobile",
  },
  {
    title: "Routiva",
    description: "Offline habit tracker with daily check-ins, streak badges, activity charts, and reminders.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "Toolora",
    description: "Utility app that brings offline tools, online tools, and optional AI workflows together.",
    tech: ["React Native", "Supabase"],
    category: "Mobile",
  },
  {
    title: "NexaPulse",
    description: "Network diagnostics app with HTTP and DNS tools, capability labels, and local run history.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "CVMate AI",
    description: "Offline resume builder with editable sections, design templates, preview, and PDF export.",
    tech: ["React Native", "SQLite"],
    category: "Mobile",
  },
  {
    title: "Yamu Bus Finder",
    description: "Sri Lankan bus route prototype with bilingual stop search, transfers, maps, and saved journeys.",
    tech: ["React Native", "Expo"],
    category: "Mobile",
  },
  {
    title: "ClipVault",
    description: "Mobile downloader with link previews, media queues, and local playback for supported sources.",
    tech: ["Expo", "Node.js"],
    category: "Mobile",
  },
  {
    title: "MiniSite",
    description: "Mobile and web builder for personal pages with templates, live preview, and publishing controls.",
    tech: ["Expo", "Vite", "Supabase"],
    category: "Web",
  },
  {
    title: "CineSuggest",
    description: "Movie discovery prototype combining TMDb data, AI recommendations, and community feedback.",
    tech: ["Next.js", "Go", "MongoDB", "Python"],
    category: "Web",
  },
  {
    title: "Nena Petha",
    description: "School learning system with administrator, teacher, and student workflows backed by MySQL.",
    tech: ["PHP", "MySQL"],
    category: "Web",
  },
];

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

        <div className="grid gap-6 md:grid-cols-2">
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
                  className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${p.gradient}`}
                >
                  <div className="absolute inset-0 bg-grid opacity-50" />
                  <div className="absolute inset-0 grid place-items-center text-6xl opacity-90 transition-transform duration-700 group-hover:scale-110">
                    {p.emoji}
                  </div>
                  <div className="absolute left-3 top-3 rounded-full glass-strong px-2.5 py-1 text-xs">
                    {p.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>

                  <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs text-muted-foreground">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-gradient-brand" /> {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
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
                      className="mt-5 inline-flex items-center rounded-lg bg-gradient-brand px-3 py-1.5 text-xs text-primary-foreground transition-transform hover:scale-105"
                    >
                      {p.demoLabel ?? "Live Demo"}
                    </a>
                  )}
                  {p.source && (
                    <a
                      href={p.source}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-lg glass px-3 py-1.5 text-xs transition-colors hover:bg-white/10"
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
                <article key={p.title} className="rounded-2xl glass p-5">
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
