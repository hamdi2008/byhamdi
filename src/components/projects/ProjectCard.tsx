import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectStatus } from "@/content/projects";
import { externalLinkProps } from "@/lib/links";

const statusTone: Record<ProjectStatus, string> = {
  New: "bg-bh-cta text-white",
  Active: "bg-[#e3efe4] text-[#2f6b3a]",
  Complete: "bg-[#ece4f7] text-bh-purple",
  Retired: "bg-[#ece6da] text-bh-muted",
};

export function StatusTag({ status }: { status: ProjectStatus }) {
  return (
    <span className={`font-mono-bh rounded-full px-[9px] py-1 text-[10.5px] tracking-[.12em] uppercase ${statusTone[status]}`}>
      {status}
    </span>
  );
}

const linkLabels = { try: "Try it", iphone: "iPhone app", code: "Code", watch: "Watch the build" } as const;

function labelFor(project: Project, k: keyof typeof linkLabels) {
  return (k === "watch" && project.watchLabel) || (k === "try" && project.tryLabel) || linkLabels[k];
}

export function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  const entries = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).filter((k) => project.links[k]);
  if (entries.length === 0) {
    return <span className={`font-mono-bh text-xs tracking-[.08em] text-bh-faint ${className}`}>No longer online</span>;
  }
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      {entries.map((k, i) => (
        <Link
          key={k}
          href={project.links[k]!}
          {...externalLinkProps(project.links[k]!)}
          aria-label={`${labelFor(project, k)}: ${project.name}`}
          className={`border-b-[1.5px] border-current pb-0.5 text-[15px] font-bold no-underline transition-colors duration-200 hover:text-bh-orange ${i === 0 ? "text-bh-orange-deep" : "text-bh-purple"}`}
        >
          {labelFor(project, k)} <span aria-hidden="true" className="font-mono-bh text-[12px]">↗</span>
        </Link>
      ))}
    </div>
  );
}

/** What's inside a product with several parts, one short line each. */
export function ProjectFeatures({ project }: { project: Project }) {
  if (!project.features) return null;
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {project.features.map((f) => (
        <li key={f.name} className="text-[15px] leading-[1.45] font-medium text-bh-body">
          <strong className="font-bold text-bh-ink-purple">{f.name}:</strong> {f.text}
        </li>
      ))}
    </ul>
  );
}

/** A project tile: screenshot, status, name, one line, what it's made with, and its links. */
export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const retired = project.status === "Retired";
  return (
    <article id={project.id} className="group flex scroll-mt-28 flex-col overflow-hidden rounded-[22px] border border-bh-hairline bg-bh-card shadow-[0_24px_48px_-36px_rgba(36,26,51,.45)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-bh-hairline bg-bh-band">
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1180px) 560px, (min-width: 768px) 50vw, 100vw"
          className={`object-cover object-top transition-transform duration-500 ease-bh group-hover:scale-[1.02] ${retired ? "grayscale-[.35]" : ""}`}
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-[clamp(20px,2.4vw,28px)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusTag status={project.status} />
          <span className="font-mono-bh text-[11px] tracking-[.12em] text-bh-muted uppercase">{project.started}</span>
        </div>
        <h3 className="m-0 text-[clamp(24px,2.4vw,30px)] leading-none font-bold tracking-[-.04em]">{project.name}</h3>
        <p className="m-0 max-w-[46ch] text-base leading-[1.55] font-medium text-bh-body">{project.description}</p>
        {project.features && (
          <p className="m-0 text-[15px] leading-[1.45] font-bold text-bh-ink-purple">{project.features.map((f) => f.name).join(" · ")}</p>
        )}
        <p className="font-mono-bh m-0 text-[11.5px] tracking-[.04em] text-bh-muted">{project.builtWith}</p>
        <ProjectLinks project={project} className="mt-auto pt-3" />
      </div>
    </article>
  );
}
