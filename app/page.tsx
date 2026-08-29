import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { Experience } from "@/components/experience";
import { OtherProjects } from "@/components/other-projects";
import { Toolkit } from "@/components/toolkit";
import { Education } from "@/components/education";
import { Certificates } from "@/components/certificates";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { TableOfContents } from "@/components/toc";

export default function Home() {
  return (
    <main>
      <TableOfContents />
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal delay={200}>
        <SelectedWork />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <OtherProjects />
      </Reveal>
      <Reveal>
        <Toolkit />
      </Reveal>
      <Reveal>
        <Education />
      </Reveal>
      <Reveal>
        <Certificates />
      </Reveal>
      <Reveal>
        <Footer />
      </Reveal>
    </main>
  );
}
