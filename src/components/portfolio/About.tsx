import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  Brain,
  Server,
  Database,
  Github,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const GITHUB_URL = "https://github.com/Axel200110";
const EMAIL_URL = "mailto:thuwanrajap076@gmail.com";

const highlights = [
  { icon: Code, label: "Full Stack Development" },
  { icon: Smartphone, label: "Mobile Development" },
  { icon: Brain, label: "Research-Based Software" },
  { icon: Server, label: "REST API Development" },
  { icon: Database, label: "Database Design" },
];

const stats = [
  { value: "6", label: "Months Internship" },
  { value: "12", label: "Featured Projects" },
  { value: "20+", label: "Technologies Used" },
  { value: "3", label: "Certifications" },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="About" title="Summary" />

        <div className="grid gap-10 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <div className="rounded-2xl glass p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoPill
                  icon={Mail}
                  label="Email"
                  value="thuwanrajap076@gmail.com"
                  href={EMAIL_URL}
                />
                <InfoPill icon={MapPin} label="Location" value="Sri Lanka" />
                <InfoPill icon={Phone} label="Phone" value="0789479949" href="tel:+94789479949" />
                <InfoPill icon={Github} label="Profile" value="Axel200110" href={GITHUB_URL} />
              </div>

              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Passionate and detail-oriented Full-Stack Developer and First Class Honours
                Computer Science graduate. I build web, mobile, and desktop applications using
                React, Next.js, Node.js, PHP, Java, Python, and Go. My projects include attendance
                and learning platforms, GPA tracking and forecasting, media discovery, and
                research software. My experience spans frontend and backend development, database
                management, REST API integration, and mobile development with React Native and Expo.
              </p>

              <p className="mt-4 text-muted-foreground">
                During my six-month software engineering internship, I worked across the software
                development life cycle, from requirements and development to testing, deployment,
                and user support. I use Agile practices and care about usable interfaces. I'm
                interested in cloud technologies and building software that solves practical problems.
              </p>

              <section aria-labelledby="education-heading" className="mt-6 border-t border-white/10 pt-5">
                <h3 id="education-heading" className="font-display text-xl font-semibold">Education</h3>
                <p className="mt-2 font-medium">BSc (Hons) in Computer Science</p>
                <p className="mt-1 text-sm text-muted-foreground">SAEGIS Campus, Colombo, Sri Lanka</p>
                <p className="mt-1 text-sm text-muted-foreground">First Class Honours</p>
                <p className="mt-1 text-sm text-muted-foreground">Gold Medalist &ndash; Best Academic Performance in the Batch</p>
                <p className="mt-1 text-sm text-muted-foreground">Graduated 19 November 2026 &middot; 2022&ndash;2026</p>
              </section>

              <div className="mt-8 flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <div
                    key={h.label}
                    className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm"
                  >
                    <h.icon className="h-4 w-4 text-[var(--brand-cyan)]" />
                    {h.label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl glass p-5 transition-all lg:flex lg:flex-col lg:items-center lg:justify-center lg:text-center hover:-translate-y-1 hover:glow-ring"
              >
                <div
                  className="absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ background: "var(--gradient-primary)", filter: "blur(40px)" }}
                />
                <div className="text-3xl font-bold text-gradient">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
            <a
              href="#projects"
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl glass p-4 text-sm transition-colors hover:bg-white/10"
            >
              <Github className="h-4 w-4" /> View featured projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoPill({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 min-w-0">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-brand text-primary-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate" title={value}>
          {value}
        </div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="min-w-0 block">
      {content}
    </a>
  ) : (
    content
  );
}
