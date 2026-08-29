import { ImagePlaceholder } from "@/components/image-placeholder";
import { SectionIndex } from "@/components/section-index";
import { projects } from "@/lib/content";

export function OtherProjects() {
  return (
    <section id="projects" className="rule px-6 pt-20 pb-16 sm:px-12 sm:pt-28 sm:pb-24 lg:pl-40 lg:pr-24">
      <SectionIndex index="03" label="Other Projects" />

      <div className="mt-10 max-w-4xl">
        {/* First project — full width, more prominence */}
        {projects[0] && (
          <article className="pb-10 border-b border-hairline">
            <ImagePlaceholder
              src={"image" in projects[0] ? projects[0].image : undefined}
              alt={`${projects[0].name} — Screenshot`}
              aspectRatio="16/9"
              className="w-full mb-6 max-w-xl"
            />
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-xl tracking-tight sm:text-2xl">
                {projects[0].name}
              </h3>
              <span className="label-mono">{projects[0].period}</span>
            </div>
            <p className="mt-3 text-base leading-relaxed text-ink-soft max-w-xl">
              {projects[0].description}
            </p>
            {"url" in projects[0] && projects[0].url && (
              <a
                href={projects[0].url}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 label-mono underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
              >
                Visit site ↗
              </a>
            )}
          </article>
        )}

        {/* Remaining projects — asymmetric 2-col grid */}
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          {projects.slice(1).map((project) => (
            <article key={project.name}>
              <ImagePlaceholder
                src={"image" in project ? project.image : undefined}
                alt={`${project.name} — Screenshot`}
                aspectRatio="16/9"
                className="w-full mb-4"
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-lg tracking-tight">
                  {project.name}
                </h3>
                <span className="label-mono">{project.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {project.description}
              </p>
              {"url" in project && project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 label-mono text-[11px] underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
                >
                  Visit site ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
