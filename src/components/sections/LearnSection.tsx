import Link from "next/link";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import { learn } from "@/content/home";
import { youtubePlaylists } from "@/content/projects";
import { externalLinkProps } from "@/lib/links";

/** Dark band: learn by watching, plus the free AI board. Replaces the old paid-sessions card. */
export default function LearnSection() {
  return (
    <Section id="learn" flush="top">
      <article className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-center gap-[clamp(28px,5vw,72px)] rounded-[28px] bg-bh-ink-purple p-[clamp(28px,4.4vw,60px)] text-bh-bg shadow-[0_40px_70px_-40px_rgba(36,26,51,.7)]">
        <div className="flex flex-col gap-[18px]">
          <Eyebrow tone="dark">{learn.eyebrow}</Eyebrow>
          <h2 className="m-0 max-w-[16ch] text-[clamp(32px,4vw,52px)] leading-[.98] font-bold tracking-[-.045em]">{learn.headline}</h2>
          <p className="m-0 max-w-[46ch] text-[17px] leading-[1.6] font-medium text-[#d9d1e6]">{learn.description}</p>
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Button href={learn.primary.href} label={learn.primary.label} size="md" className="max-sm:w-full" />
            <Button href={learn.secondary.href} label={learn.secondary.label} variant="secondary" size="md" className="max-sm:w-full" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="font-mono-bh mb-2 text-[11px] tracking-[.2em] text-[#b9aed0] uppercase">{learn.playlistsTitle}</span>
          <ul className="m-0 flex list-none flex-col p-0">
            {youtubePlaylists.map((pl, i) => (
              <li key={pl.href} className={i > 0 ? "border-t border-white/15" : ""}>
                <Link
                  href={pl.href}
                  {...externalLinkProps(pl.href)}
                  className="flex items-center justify-between gap-5 py-5 text-[clamp(18px,1.9vw,24px)] leading-[1.2] font-bold tracking-[-.025em] text-bh-bg no-underline transition-colors duration-200 hover:text-bh-orange-light"
                >
                  {pl.label}
                  <span aria-hidden="true" className="font-mono-bh text-base text-bh-orange-light">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Section>
  );
}
