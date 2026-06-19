import { about, education } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="About me">
      <div className="grid gap-12 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="space-y-4">
            {about.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-lg border border-border bg-surface p-4"
              >
                <dt className="font-mono text-xs uppercase tracking-wide text-muted">
                  {h.label}
                </dt>
                <dd className="mt-1 font-medium text-fg">{h.value}</dd>
              </div>
            ))}
            <div className="rounded-lg border border-border bg-surface p-4">
              <dt className="font-mono text-xs uppercase tracking-wide text-muted">
                Education
              </dt>
              <dd className="mt-1 font-medium text-fg">{education.degree}</dd>
              <dd className="text-sm text-muted">
                {education.school} · {education.year} · CGPA {education.cgpa}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
