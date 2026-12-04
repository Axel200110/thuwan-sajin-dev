import { motion } from "framer-motion";
import {
  Activity,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardList,
  Film,
  GraduationCap,
  LibraryBig,
  MapPin,
  Receipt,
  Trophy,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const ITEMS = [
  {
    year: "2024",
    icon: Briefcase,
    title: "Software Engineer Intern - Ceylon Academy",
    text: "Built practical web solutions during a six-month internship and strengthened full-stack development skills.",
  },
  {
    year: "2025",
    icon: Calculator,
    title: "GPA Calculator Mobile App",
    text: "Created a React Native app for GPA and CGPA calculations with a clean mobile-first experience.",
  },
  {
    year: "2025",
    icon: Film,
    title: "Movie and Music Streaming Platforms",
    text: "Designed responsive entertainment platforms focused on modern layouts and media-rich user flows.",
  },
  {
    year: "2025",
    icon: Trophy,
    title: "MCQ Learning App and Medalist Recommendation System",
    text: "Delivered an educational mobile app and a research-based recommendation system for achievement analysis.",
  },
  {
    year: "Recent",
    icon: ClipboardList,
    title: "Attendly",
    text: "Built a smart attendance app with a responsive teacher dashboard, student views, QR sessions, and reports.",
  },
  {
    year: "Recent",
    icon: LibraryBig,
    title: "MindVault AI",
    text: "Created a mobile knowledge vault for notes, documents, voice memos, and study workflows.",
  },
  {
    year: "Featured Project",
    icon: Receipt,
    title: "NexaPOS Pro",
    text: "Built offline checkout for Windows, with local SQLite transactions that sync when the connection returns.",
  },
  {
    year: "Featured Project",
    icon: BookOpen,
    title: "Study Buddy",
    text: "Built a study assistant that turns lecture PDFs into quizzes, flashcards, summaries, and answers with page references.",
  },
  {
    year: "Featured Project",
    icon: MapPin,
    title: "Serendib Trails",
    text: "Developed venue discovery, food ordering, and room booking flows for customers and merchants.",
  },
  {
    year: "Featured Research",
    icon: Activity,
    title: "Dengue Watch",
    text: "Compared weekly forecasting models and baselines across 26 Sri Lankan reporting areas.",
  },
  {
    year: "2026",
    icon: GraduationCap,
    title: "BSc (Hons) in Computer Science - SAEGIS Campus",
    text: "Graduated on 19 November 2026 with First Class Honours and the Gold Medal for Best Academic Performance in the Batch.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading eyebrow="Experience" title="My Journey" />

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/20 to-transparent md:left-1/2" />
          <ul className="space-y-10">
            {ITEMS.map(({ icon: Icon, ...it }, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={it.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative md:grid md:grid-cols-2 md:gap-10"
                >
                  <div
                    className={`pl-12 md:pl-0 ${left ? "md:pr-10 md:text-right" : "md:order-2 md:pl-10"}`}
                  >
                    <div className="inline-flex rounded-full bg-gradient-brand px-3 py-1 text-xs font-medium text-primary-foreground">
                      {it.year}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold">{it.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
                  </div>
                  <span className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-[var(--shadow-glow)] md:left-1/2 md:-translate-x-1/2">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div className={left ? "md:order-2" : ""} />
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
