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

export const PROJECTS: Project[] = [
  {
    title: "NexaPOS Pro",
    demoUrl: "/demos/nexapos-offline-demo.mp4",
    demoLabel: "Watch Offline Demo",
    description:
      "A point-of-sale system that records sales offline and syncs them when the connection returns.",
    tech: ["React", "Electron", "Express", "SQLite"],
    features: ["Offline checkout", "Two-way sync", "Credit settlement", "Refund tracking"],
    category: "Web",
    gradient: "from-emerald-600/15 via-teal-600/10 to-emerald-900/5",
    emoji: "🧾",
  },
  {
    title: "Dengue Watch",
    demoUrl: "/demos/dengue-watch-demo.mp4",
    demoLabel: "Watch App Demo",
    description:
      "A research dashboard comparing historical dengue reports and weekly model forecasts across 26 Sri Lankan reporting areas.",
    tech: ["Python", "scikit-learn", "Expo", "SQLite"],
    features: ["Nine ML models", "Two baselines", "Time-based validation", "Area-level forecasts"],
    category: "Research",
    gradient: "from-teal-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "📊",
  },
  {
    title: "SkillX",
    demoUrl: "https://skillx-8o9.pages.dev",
    description:
      "An English–Sinhala platform where members find skill-exchange partners, arrange sessions, and chat.",
    tech: ["React Native", "Expo", "Supabase"],
    features: [
      "Bilingual discovery",
      "Exchange requests",
      "Private report attachments",
      "Moderator dashboard",
    ],
    category: "Mobile",
    gradient: "from-green-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🤝",
  },
  {
    title: "Study Buddy",
    demoUrl: "/demos/study-buddy-demo.mp4",
    demoLabel: "Watch App Demo",
    description:
      "An Android study assistant that turns lecture PDFs into summaries with page references, quizzes, and flashcards.",
    tech: ["Expo", "FastAPI", "Firestore", "Gemini"],
    features: ["PDF questions", "Page references", "Saved study packs", "Quiz progress"],
    category: "Mobile",
    gradient: "from-emerald-600/15 via-teal-600/10 to-emerald-900/5",
    emoji: "📖",
  },
  {
    title: "Serendib Trails",
    demoUrl: "http://16.192.221.157:5000/",
    description:
      "A Sri Lankan discovery platform for finding venues, ordering food, and booking rooms.",
    tech: ["React", "Express", "MongoDB", "Leaflet"],
    features: [
      "Venue maps",
      "Room bookings",
      "Merchant order management",
      "Notification preferences",
    ],
    category: "Web",
    gradient: "from-teal-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🗺️",
  },
  {
    title: "EduNova AI Pro",
    demoUrl: "https://edunova-ai-pro-thuwans-projects.vercel.app",
    description:
      "A learning platform where institutes manage courses and students access lessons on web and mobile.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Expo"],
    features: [
      "Institute enrollment",
      "Email verification",
      "Course materials",
      "Document-based AI tutor",
    ],
    category: "Web",
    gradient: "from-green-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🎒",
  },
  {
    title: "GPA Tracker Premium",
    demoUrl: "/demos/gpa-tracker-demo.mp4",
    demoLabel: "Watch App Demo",
    description:
      "A mobile GPA tracker and research project comparing three classifiers on 500 simulated student profiles.",
    tech: ["React Native", "Firestore", "Python", "scikit-learn"],
    features: [
      "Semester GPA forecasts",
      "Study-note analysis",
      "Classifier comparison",
      "Feature importance",
    ],
    category: "Research",
    gradient: "from-emerald-600/15 via-teal-600/10 to-emerald-900/5",
    emoji: "📈",
  },
  {
    title: "AESTHETIC",
    demoUrl: "https://chipper-dusk-5e5d36.netlify.app",
    description:
      "A scoring prototype for Sri Lankan performing arts competitions that examines consistency across judges’ ratings.",
    tech: ["JavaScript", "Chart.js", "Supabase"],
    features: ["Weighted criteria", "Performer rankings", "Judge consistency", "Event management"],
    category: "Research",
    gradient: "from-teal-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🏅",
    source: "https://github.com/Axel200110/AESTHETIC",
  },
  {
    title: "Attendly",
    demoUrl: "https://attendly-bcy.pages.dev/",
    demoLabel: "Explore Web Demo",
    description:
      "A smart attendance app with an Android experience and a responsive teacher web dashboard.",
    tech: ["Expo", "TypeScript", "Supabase", "Cloudflare Pages"],
    features: ["QR attendance", "Teacher and student views", "Class schedules", "CSV reports"],
    category: "Web",
    gradient: "from-green-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🎓",
  },
  {
    title: "MindVault AI",
    demoUrl: "/demos/mindvault-ai-demo.mp4",
    demoLabel: "Watch App Demo",
    description:
      "An offline-first mobile knowledge vault for notes, documents, voice memos, and study tools.",
    tech: ["React Native", "Expo", "SQLite", "FastAPI", "Gemini"],
    features: ["Note vault", "PDF library", "Voice memos", "Flashcards"],
    category: "Mobile",
    gradient: "from-emerald-600/15 via-teal-600/10 to-emerald-900/5",
    emoji: "📚",
  },
  {
    title: "CineVault",
    demoUrl: "https://cinevault-nine-alpha.vercel.app",
    description:
      "A movie and TV discovery platform for web and mobile, with TMDb-powered browsing, watchlists, and community reviews.",
    tech: ["Next.js", "Expo", "Supabase", "TMDb"],
    features: [
      "Movie and TV catalog",
      "TMDb search",
      "Personal watchlists",
      "Comments and reviews",
    ],
    category: "Web",
    gradient: "from-teal-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🎬",
  },
  {
    title: "MCQ Learning App",
    demoUrl: "/demos/mcq-learning-demo.mp4",
    demoLabel: "Watch App Demo",
    description:
      "Mobile learning app with subject modules, timed MCQ assessments, and performance history.",
    tech: ["React Native", "Expo"],
    features: [
      "Interactive MCQs",
      "Mobile-friendly UI",
      "Learner-focused flows",
      "Simple navigation",
    ],
    category: "Mobile",
    gradient: "from-green-600/15 via-emerald-600/10 to-teal-900/5",
    emoji: "🧠",
  },
];

type MoreProject = Pick<Project, "title" | "description" | "tech" | "category">;

export const MORE_PROJECTS: MoreProject[] = [
  {
    title: "SpendWise",
    description:
      "Offline expense tracker with budgets, receipt photos, exports, and an English–Sinhala interface.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "TaskFlow Pro",
    description:
      "Task manager with recurring tasks, calendar views, a focus timer, and progress analytics.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "SubWatch",
    description:
      "Subscription tracker with a payment calendar, renewal reminders, and currency-specific analytics.",
    tech: ["React Native", "Supabase"],
    category: "Mobile",
  },
  {
    title: "Routiva",
    description:
      "Offline habit tracker with daily check-ins, streak badges, activity charts, and reminders.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "Toolora",
    description:
      "Utility app that brings offline tools, online tools, and optional AI workflows together.",
    tech: ["React Native", "Supabase"],
    category: "Mobile",
  },
  {
    title: "NexaPulse",
    description:
      "Network diagnostics app with HTTP and DNS tools, capability labels, and local run history.",
    tech: ["Expo", "SQLite"],
    category: "Mobile",
  },
  {
    title: "CVMate AI",
    description:
      "Offline resume builder with editable sections, design templates, preview, and PDF export.",
    tech: ["React Native", "SQLite"],
    category: "Mobile",
  },
  {
    title: "Yamu Bus Finder",
    description:
      "Sri Lankan bus route prototype with bilingual stop search, transfers, maps, and saved journeys.",
    tech: ["React Native", "Expo"],
    category: "Mobile",
  },
  {
    title: "ClipVault",
    description:
      "Mobile downloader with link previews, media queues, and local playback for supported sources.",
    tech: ["Expo", "Node.js"],
    category: "Mobile",
  },
  {
    title: "MiniSite",
    description:
      "Mobile and web builder for personal pages with templates, live preview, and publishing controls.",
    tech: ["Expo", "Vite", "Supabase"],
    category: "Web",
  },
  {
    title: "CineSuggest",
    description:
      "Movie discovery prototype combining TMDb data, AI recommendations, and community feedback.",
    tech: ["Next.js", "Go", "MongoDB", "Python"],
    category: "Web",
  },
  {
    title: "Nena Petha",
    description:
      "School learning system with administrator, teacher, and student workflows backed by MySQL.",
    tech: ["PHP", "MySQL"],
    category: "Web",
  },
];
