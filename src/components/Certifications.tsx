import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="05 / Credentials" title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 0.05}>
            <div className="flex h-full items-start gap-4 rounded-xl border border-border bg-surface p-5">
              <span
                className="mt-0.5 rounded-lg bg-accent/10 p-2 text-accent"
                aria-hidden
              >
                <Award className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-medium leading-snug text-fg">{cert.name}</h3>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                  >
                    Verify <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
