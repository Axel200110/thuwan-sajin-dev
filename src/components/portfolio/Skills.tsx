import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Code2, Server, Database, Wrench, Smartphone, Brain } from "lucide-react";

const groups = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-sky-400 to-blue-500",
    skills: {
      React: 92,
      "Next.js": 96,
      TypeScript: 97,
      JavaScript: 98,
      "Tailwind CSS": 97,
      HTML5: 95,
      CSS3: 97,
      Bootstrap: 93,
    },
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-fuchsia-400 to-purple-500",
    skills: {
      "Node.js": 96,
      Express: 94,
      FastAPI: 94,
      Laravel: 93,
      Flask: 92,
      Django: 91,
      PHP: 94,
      Java: 95,
      "Spring Boot": 92,
      Go: 92,
    },
  },
  {
    title: "Databases",
    icon: Database,
    color: "from-cyan-400 to-teal-500",
    skills: {
      PostgreSQL: 93,
      MySQL: 96,
      "SQL Server": 92,
      MongoDB: 95,
      Firebase: 94,
      Supabase: 94,
      SQLite: 94,
    },
  },
  {
    title: "Mobile & Desktop",
    icon: Smartphone,
    color: "from-rose-400 to-orange-500",
    skills: { "React Native": 96, Expo: 96, Electron: 92 },
  },
  {
    title: "Research & Data",
    icon: Brain,
    color: "from-violet-400 to-indigo-500",
    skills: {
      Python: 96,
      pandas: 94,
      "scikit-learn": 93,
      Classification: 93,
      Forecasting: 92,
      "Model evaluation": 93,
    },
  },
  {
    title: "Tools & Practices",
    icon: Wrench,
    color: "from-amber-400 to-orange-500",
    skills: {
      Git: 92,
      GitHub: 92,
      "VS Code": 95,
      Docker: 91,
      Postman: 96,
      "REST APIs": 96,
      Agile: 92,
      Testing: 93,
    },
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Skills"
          title="My Tech Stack"
          description="Self-assessed skill levels across the technologies and practices I use."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl glass p-4 sm:p-5 transition-all hover:-translate-y-1 hover:glow-ring"
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${group.color} text-white shadow-md`}
                >
                  <group.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold">{group.title}</h3>
              </div>
              <div className="space-y-2">
                {Object.entries(group.skills).map(([skill, level]) => (
                  <div key={skill}>
                    <div className="mb-1 flex justify-between gap-3 text-sm">
                      <span>{skill}</span>
                      <span className="text-muted-foreground">{level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-brand"
                        style={{ width: `${level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
