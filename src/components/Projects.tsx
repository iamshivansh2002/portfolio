import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Projects() {
  return (
    <Section id="projects" eyebrow="03 / Work" title="Featured projects">
      <div className="space-y-8">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.05}>
            <article className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 md:p-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-fg md:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{project.tagline}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} source code on GitHub`}
                      className="text-muted transition-colors hover:text-accent"
                    >
                      <Github className="h-5 w-5" aria-hidden />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} live demo`}
                      className="text-muted transition-colors hover:text-accent"
                    >
                      <ExternalLink className="h-5 w-5" aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

              <div className="mt-4 rounded-lg border border-border bg-bg p-4">
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-medium text-fg">The problem · </span>
                  {project.problem}
                </p>
              </div>

              <ul className="mt-4 space-y-2">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    {h}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
