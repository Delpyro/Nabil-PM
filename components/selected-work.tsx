import { ImagePlaceholder } from "@/components/image-placeholder";
import { SectionIndex } from "@/components/section-index";
import { selectedWork } from "@/lib/content";

export function SelectedWork() {
  return (
    <section id="work" className="rule px-6 pt-20 pb-16 sm:px-12 sm:pt-28 sm:pb-24 lg:pl-40 lg:pr-24">
      <SectionIndex index={selectedWork.index} label={selectedWork.label} />

      <div className="mt-10 max-w-2xl">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
            {selectedWork.name}
          </h2>
          <span className="label-mono">{selectedWork.period}</span>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          {selectedWork.summary}
        </p>
      </div>

      {/* Product mockup placeholders — replace src with your screenshots */}
      <div className="mt-12 max-w-4xl">
        <ImagePlaceholder
          src="/image/ruangjuang/1.png"
          alt="ruangjuang.id — Main view"
          aspectRatio="16/9"
          className="w-full"
        />
        <div className="mt-4 grid grid-cols-2 gap-4">
          <ImagePlaceholder
            src="/image/ruangjuang/2.png"
            alt="ruangjuang.id — Detail 1"
            aspectRatio="4/3"
            className="w-full"
          />
          <ImagePlaceholder
            src="/image/ruangjuang/3.png"
            alt="ruangjuang.id — Detail 2"
            aspectRatio="4/3"
            className="w-full"
          />
        </div>
      </div>

      {/* Problem → Solution narrative */}
      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16 max-w-4xl">
        <div>
          <h3 className="label-mono text-gold mb-3">Problem</h3>
          <p className="text-base leading-relaxed text-ink-soft">
            {selectedWork.problem}
          </p>
        </div>

        <div>
          <h3 className="label-mono text-gold mb-3">Solution</h3>
          <p className="text-base leading-relaxed text-ink-soft">
            {selectedWork.solution}
          </p>
        </div>
      </div>

      {/* Impact metrics */}
      <div className="rule mt-12 pt-8">
        <h3 className="label-mono text-gold mb-6">Impact</h3>
        <div className="flex flex-wrap gap-x-12 gap-y-4">
          {selectedWork.impact.map((item) => (
            <p key={item} className="text-base font-display text-ink">
              {item}
            </p>
          ))}
        </div>
      </div>

      {/* Stack */}
      <div className="mt-10">
        <p className="label-mono">
          {selectedWork.stack.join(" · ")}
        </p>
      </div>
    </section>
  );
}
