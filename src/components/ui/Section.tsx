import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`mx-auto w-full max-w-content px-6 py-20 md:py-28 ${className ?? ""}`}
    >
      <div className="mb-12">
        <p className="mb-2 font-mono text-sm font-medium tracking-wide text-accent">
          {eyebrow}
        </p>
        <h2
          id={`${id}-heading`}
          className="text-3xl font-semibold tracking-tight text-fg md:text-4xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
