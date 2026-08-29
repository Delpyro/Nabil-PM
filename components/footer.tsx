import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="rule px-6 pt-12 pb-16 sm:px-12 sm:pt-16 sm:pb-20 lg:pl-40 lg:pr-24">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 label-mono">
        <a
          href={`mailto:${profile.email}`}
          className="underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
        >
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
        >
          LinkedIn
        </a>
        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
        >
          Résumé ↗
        </a>
        <a
          href="https://ruangjuang.id"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
        >
          ruangjuang.id
        </a>
      </div>

      <p className="mt-8 text-xs text-ink-soft">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
