import { SectionIndex } from "@/components/section-index";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="bg-paper-alt px-6 pt-20 pb-16 sm:px-12 sm:pt-28 sm:pb-24 lg:pl-40 lg:pr-24">
      <SectionIndex index="02" label="Experience" />

      <div className="mt-10 space-y-14 max-w-4xl">
        {experience.map((entry) => (
          <article
            key={entry.org}
            className="grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-12"
          >
            {/* Left column — date & location */}
            <div className="space-y-1">
              <p className="label-mono">{entry.period}</p>
              <p className="label-mono">{entry.location}</p>
            </div>

            {/* Right column — content */}
            <div>
              <h3 className="font-display text-xl tracking-tight sm:text-2xl">
                {entry.org}
              </h3>
              <p className="font-display italic text-navy mt-1">
                {entry.role}
              </p>

              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {entry.description}
              </p>

              <p className="mt-4 font-display text-base text-ink">
                {entry.impact}
              </p>

              <p className="mt-4 label-mono">
                {entry.stack.join(" · ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
