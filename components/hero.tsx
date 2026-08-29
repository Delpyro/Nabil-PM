import { ImagePlaceholder } from "@/components/image-placeholder";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section className="px-6 pt-24 pb-16 sm:px-12 sm:pt-32 sm:pb-24 lg:pl-40 lg:pr-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_minmax(280px,_400px)] lg:gap-16 xl:gap-24 items-center">
        {/* Left Column: All Text */}
        <div>
          <p className="label-mono mb-6">
            {profile.location} · Available for internships
          </p>

          <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="font-display italic text-xl text-navy mt-4 sm:text-2xl">
            {profile.role}
          </p>

          <div className="rule mt-10 pt-8">
            <p className="text-base leading-relaxed text-ink-soft sm:text-lg max-w-md">
              {profile.intro}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 label-mono">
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
          </div>
        </div>

        {/* Right Column: Large Portrait with Decorative Border */}
        <div className="relative group">
          <ImagePlaceholder
            src="/image/profile_gpt.png"
            alt="Portrait"
            aspectRatio="4/5"
            className="w-full max-w-[320px] sm:max-w-[400px] lg:max-w-full mx-auto h-auto object-cover rounded-sm shadow-sm transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:shadow-md relative z-10"
          />
          {/* Subtle offset border acting as a frame (parallax/interactive feel) */}
          <div className="absolute top-4 left-4 w-full h-full max-w-[320px] sm:max-w-[400px] lg:max-w-full border border-hairline rounded-sm transition-transform duration-700 ease-out group-hover:translate-x-2 group-hover:translate-y-2 z-0 mx-auto right-0" />
        </div>
      </div>
    </section>
  );
}
