import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-muted transition-colors hover:text-fg"
          >
            <Github className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-muted transition-colors hover:text-fg"
          >
            <Linkedin className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Send an email"
            className="text-muted transition-colors hover:text-fg"
          >
            <Mail className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
