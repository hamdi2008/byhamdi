import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import { ProjectFeatures, ProjectLinks, StatusTag } from "@/components/projects/ProjectCard";
import { latest } from "@/content/home";
import { latestBuild } from "@/content/projects";

/** Big spotlight for the newest project. */
export default function LatestBuildSection() {
  const p = latestBuild;
  return (
    <Section id="latest" tone="band">
      <article className="grid grid-cols-1 items-center gap-[clamp(28px,4vw,60px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-bh-hairline bg-bh-card shadow-[0_40px_70px_-40px_rgba(36,26,51,.55)]">
          <Image src={p.image} alt={`${p.name} screenshot`} fill priority sizes="(min-width: 768px) 620px, 100vw" className="object-cover object-top" />
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>{latest.eyebrow}</Eyebrow>
            <StatusTag status={p.status} />
          </div>
          <h2 className="m-0 text-[clamp(40px,5.4vw,72px)] leading-[.94] font-bold tracking-[-.05em]">{p.name}</h2>
          <p className="m-0 max-w-[36ch] text-[clamp(18px,1.6vw,22px)] leading-[1.45] font-medium tracking-[-.01em] text-bh-ink-purple">{p.description}</p>
          <ProjectFeatures project={p} />
          <p className="m-0 text-base leading-[1.55] font-medium text-bh-body">{latest.note}</p>
          <p className="font-mono-bh m-0 text-[11.5px] tracking-[.04em] text-bh-muted">
            {p.started} · {p.builtWith}
          </p>
          <ProjectLinks project={p} className="pt-2" />
        </div>
      </article>
    </Section>
  );
}
