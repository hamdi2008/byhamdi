import AccentText from "@/components/ui/AccentText";
import Section from "@/components/ui/Section";
import TextLink from "@/components/ui/TextLink";
import ProjectCard from "@/components/projects/ProjectCard";
import { building } from "@/content/home";
import { buildingNow } from "@/content/projects";

export default function BuildingSection() {
  return (
    <Section id="building" innerClassName="flex flex-col gap-[clamp(28px,4vw,48px)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="m-0 text-[clamp(36px,5vw,66px)] leading-[.94] font-bold tracking-[-.05em]">
          <AccentText {...building.heading} color="purple" />
        </h2>
        <TextLink href={building.allLink.href} color="purple" className="pb-0.5 text-base">
          {building.allLink.label} →
        </TextLink>
      </div>
      <div className={`grid grid-cols-1 gap-[clamp(16px,2vw,28px)] ${buildingNow.length % 3 === 0 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {buildingNow.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </Section>
  );
}
