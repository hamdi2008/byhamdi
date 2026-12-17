import Link from "next/link";
import AccentText from "@/components/ui/AccentText";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import { StatusTag } from "@/components/projects/ProjectCard";
import { log } from "@/content/home";
import { buildLog, buildLogStart } from "@/content/projects";

/** The journey: every build in order, newest first, back to where it started. */
export default function BuildLogSection() {
  return (
    <Section id="log" tone="band" innerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-[clamp(28px,5vw,72px)]">
      <div className="flex flex-col gap-4 md:sticky md:top-32">
        <Eyebrow>{log.eyebrow}</Eyebrow>
        <h2 className="m-0 text-[clamp(36px,5vw,66px)] leading-[.94] font-bold tracking-[-.05em]">
          <AccentText {...log.heading} color="orange" />
        </h2>
      </div>
      <ol className="m-0 flex list-none flex-col border-l-[1.5px] border-bh-hairline-alt p-0">
        {buildLog.map((item) => (
          <li key={item.what} className="relative pl-7">
            <span aria-hidden="true" className="absolute top-[26px] -left-[6px] h-[11px] w-[11px] rounded-full border-2 border-bh-band bg-bh-orange" />
            <Link href={item.href} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-bh-hairline-alt py-4 no-underline transition-colors duration-200 hover:text-bh-orange">
              <span className="font-mono-bh w-[86px] flex-none text-xs tracking-[.1em] text-bh-muted uppercase">{item.when}</span>
              <span className="text-[clamp(18px,1.7vw,22px)] font-bold tracking-[-.03em] text-bh-ink">{item.what}</span>
              <StatusTag status={item.status} />
            </Link>
          </li>
        ))}
        <li className="relative pl-7">
          <span aria-hidden="true" className="absolute top-[26px] -left-[6px] h-[11px] w-[11px] rounded-full border-2 border-bh-band bg-bh-purple" />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-4">
            <span className="font-mono-bh w-[86px] flex-none text-xs tracking-[.1em] text-bh-muted uppercase">{buildLogStart.when}</span>
            <span className="text-[clamp(16px,1.5vw,19px)] font-semibold tracking-[-.02em] text-bh-body">{buildLogStart.what}</span>
          </div>
        </li>
      </ol>
    </Section>
  );
}
