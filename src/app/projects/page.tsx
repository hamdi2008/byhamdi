import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import AccentText from "@/components/ui/AccentText";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import ProjectCard from "@/components/projects/ProjectCard";
import { groups, projects } from "@/content/projects";

const pageUrl = "https://byhamdi.com/projects";
const description = "Everything Hamdi Mohamud has built with AI: active products, finished projects, free tools and earlier builds, with links to try them, read the code or watch the build.";

export const metadata: Metadata = {
  title: "Everything I've Built",
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Everything I've Built — By Hamdi",
    description,
    url: pageUrl,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "By Hamdi — Building useful AI-powered products." }],
  },
};

export default function ProjectsPage() {
  const visibleGroups = groups.filter((g) => projects.some((p) => p.group === g.id));
  return (
    <>
      <Nav />
      <main className="relative z-[1] font-grotesk text-bh-ink">
        <section className="px-[clamp(20px,4vw,52px)] pt-[clamp(40px,8vw,104px)] pb-[clamp(36px,5vw,64px)]">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-6">
            <Eyebrow>Projects · {projects.length} builds</Eyebrow>
            <h1 className="m-0 max-w-[14ch] text-[clamp(46px,7vw,96px)] leading-[.92] font-bold tracking-[-.055em]">
              <AccentText before="Everything I've " accent="built" after="." color="orange" />
            </h1>
            <p className="m-0 max-w-[52ch] text-[clamp(17px,1.5vw,20px)] leading-[1.5] font-medium text-bh-body">
              Active products, finished projects, free tools and earlier builds. Try them, read the code, or watch me build them on YouTube.
            </p>
            <nav aria-label="Project groups" className="flex flex-wrap gap-2 pt-2">
              {visibleGroups.map((g) => (
                <Link
                  key={g.id}
                  href={`#${g.id}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-bh-hairline-alt bg-bh-card/70 px-4 text-sm font-semibold text-bh-body no-underline transition-colors duration-200 hover:border-bh-orange/60 hover:text-bh-ink"
                >
                  {g.title}
                  {g.accent}
                  <span className="font-mono-bh text-[11px] text-bh-muted">{projects.filter((p) => p.group === g.id).length}</span>
                </Link>
              ))}
            </nav>
          </div>
        </section>

        {visibleGroups.map((g, i) => (
          <Section key={g.id} id={g.id} tone={i % 2 === 0 ? "band" : "default"} innerClassName="flex flex-col gap-[clamp(24px,3vw,40px)]">
            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-[clamp(34px,4.6vw,60px)] leading-[.94] font-bold tracking-[-.05em]">
                <AccentText before={g.title} accent={g.accent} color={g.id === "earlier" ? "purple" : "orange"} />
              </h2>
              <p className="m-0 max-w-[52ch] text-[17px] leading-[1.55] font-medium text-bh-body">{g.intro}</p>
            </div>
            <div className={`grid grid-cols-1 gap-[clamp(16px,2vw,28px)] md:grid-cols-2 ${projects.filter((p) => p.group === g.id).length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
              {projects
                .filter((p) => p.group === g.id)
                .map((p, j) => (
                  <ProjectCard key={p.id} project={p} priority={i === 0 && j < 2} />
                ))}
            </div>
          </Section>
        ))}
      </main>
      <Footer />
    </>
  );
}
