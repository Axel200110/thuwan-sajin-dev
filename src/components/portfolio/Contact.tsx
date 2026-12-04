import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Send, Phone } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const EMAIL = "thuwanrajap076@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string }>();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const email = String(fields.get("email") || "").trim();
    const subject = String(fields.get("subject") || "").trim();
    const message = String(fields.get("message") || "").trim();
    if (!name || !email || !subject || !message) {
      setStatus({ kind: "error", text: "Please complete all four fields." });
      return;
    }

    setSending(true);
    setStatus(undefined);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: "New portfolio message",
          _honey: fields.get("_honey"),
        }),
      });
      const result = await response.json();
      if (typeof result.message === "string" && /activat/i.test(result.message)) {
        setStatus({
          kind: "error",
          text: "This form is awaiting email confirmation. You can email me directly in the meantime.",
        });
      } else if (response.ok && (result.success === true || result.success === "true")) {
        form.reset();
        setStatus({ kind: "success", text: "Your message was submitted. Thank you!" });
      } else {
        throw new Error("The contact service did not accept the submission");
      }
    } catch {
      setStatus({
        kind: "error",
        text: "I couldn't confirm your submission. Try again or email me directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          description="Have a project in mind? Reach out and I would love to hear about it."
        />
        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 md:col-span-2"
          >
            <InfoRow icon={MapPin} label="Location" value="Sri Lanka" />
            <InfoRow icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
            <InfoRow icon={Phone} label="Phone" value="0789479949" href="tel:+94789479949" />
            <InfoRow
              icon={Github}
              label="GitHub"
              value="github.com/Axel200110"
              href="https://github.com/Axel200110"
            />
            <InfoRow
              icon={Linkedin}
              label="LinkedIn"
              value="linkedin.com/in/thuwan-dev"
              href="https://www.linkedin.com/in/thuwan-dev/"
            />
          </motion.div>
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            method="post"
            action={`https://formsubmit.co/${EMAIL}`}
            aria-busy={sending}
            className="space-y-4 rounded-2xl glass p-6 md:col-span-3"
          >
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name" name="name" />
              <Field label="Email" name="email" type="email" />
            </div>
            <Field label="Subject" name="subject" />
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-muted-foreground"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={4000}
                rows={5}
                className="w-full resize-none rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-foreground dark:text-white placeholder:text-muted-foreground outline-none transition-colors focus:border-[var(--brand-blue)] focus:bg-black/[0.06] dark:focus:bg-white/10"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              <Send className="h-4 w-4" /> {sending ? "Sending…" : "Send Message"}
            </button>
            {status && (
              <p
                role={status.kind === "error" ? "alert" : "status"}
                className="text-sm text-muted-foreground"
              >
                {status.text}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        maxLength={type === "email" ? 254 : 150}
        className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 px-4 py-3 text-sm text-foreground dark:text-white placeholder:text-muted-foreground outline-none transition-colors focus:border-[var(--brand-blue)] focus:bg-black/[0.06] dark:focus:bg-white/10"
        placeholder={label}
      />
    </div>
  );
}

function InfoRow({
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
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl glass p-4 transition-colors hover:bg-white/10">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
