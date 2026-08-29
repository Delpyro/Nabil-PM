import { SectionIndex } from "@/components/section-index";
import { toolkit } from "@/lib/content";

export function Toolkit() {
  return (
    <section id="toolkit" className="bg-paper-alt px-6 pt-20 pb-16 sm:px-12 sm:pt-28 sm:pb-24 lg:pl-40 lg:pr-24">
      <SectionIndex index="04" label="Toolkit" />

      <ul className="mt-10 max-w-2xl divide-y divide-hairline">
        {toolkit.map((tool) => (
          <li key={tool.name} className="py-5 first:pt-0 last:pb-0">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <h3 className="font-display text-lg tracking-tight text-ink min-w-[160px]">
                {tool.name}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                {tool.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
