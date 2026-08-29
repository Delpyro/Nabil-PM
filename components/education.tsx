import { SectionIndex } from "@/components/section-index";
import { education } from "@/lib/content";

export function Education() {
  return (
    <section id="education" className="rule px-6 pt-20 pb-16 sm:px-12 sm:pt-28 sm:pb-24 lg:pl-40 lg:pr-24">
      <SectionIndex index="05" label="Education & Involvement" />

      <div className="mt-10 grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-12 max-w-4xl">
        {/* Left — period */}
        <div>
          <p className="label-mono">{education.period}</p>
        </div>

        {/* Right — details */}
        <div>
          <h3 className="font-display text-xl tracking-tight sm:text-2xl">
            {education.school}
          </h3>
          <p className="font-display italic text-navy mt-1">
            {education.degree}
          </p>
          <p className="mt-1 label-mono">GPA {education.gpa}</p>

          <ul className="mt-8 space-y-3">
            {education.involvement.map((item) => (
              <li
                key={item}
                className="text-sm leading-relaxed text-ink-soft pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-hairline"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
