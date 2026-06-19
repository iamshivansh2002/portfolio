import { growth } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Growth() {
  return (
    <Section id="growth" eyebrow="04 / Direction" title="Learning & growth">
      <Reveal>
        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted">
          {growth.intro}
        </p>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {growth.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <span className="font-mono text-sm text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
