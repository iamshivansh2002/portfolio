import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { hero, site } from "@/lib/data";
import { Reveal } from "./ui/Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[92vh] max-w-content flex-col justify-center px-6 pt-24"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <Reveal>
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
          {hero.badge}
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-tight text-fg md:text-6xl">
          {hero.headline}
        </h1>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          {hero.subheadline}
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Get in touch
          </a>
          <a
            href={site.resume}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download Resume
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface p-2.5 text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface p-2.5 text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </Reveal>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-fg md:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
