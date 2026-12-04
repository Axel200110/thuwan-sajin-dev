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
    title: "Student Management System",
    description: "Full-stack platform for managing student records, enrollment, and grading.",
    tech: ["React", "Node.js", "MongoDB"],
    features: [
      "Student registration",
      "Course enrollment",
      "Grade management",
      "Dashboard analytics",
    ],
    category: "Web",
    gradient: "from-sky-500/40 via-blue-500/30 to-indigo-500/40",
    emoji: "🎓",
  },
  {
    title: "eLearning Platform",
    description:
      "Online learning system with courses, quizzes, certificates and progress tracking.",
    tech: ["PHP", "MySQL"],
    features: ["Video lessons", "Quiz system", "Certificates", "Progress tracking"],
    category: "Web",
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

const FILTERS = ["All", "Web", "Mobile", "Research"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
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
      </div>
    </section>
  );
}
