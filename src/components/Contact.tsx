import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { site } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Contact() {
  return (
    <Section id="contact" eyebrow="06 / Contact" title="Let's work together">
      <Reveal>
        <div className="rounded-2xl border border-border bg-surface p-8 md:p-12">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            I&apos;m actively looking for Frontend, Backend, and Full Stack
            Developer roles. If you think I&apos;d be a good fit for your
            team, I&apos;d love to hear from you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" aria-hidden />
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden />
              GitHub
            </a>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4" aria-hidden />
            {site.location}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
