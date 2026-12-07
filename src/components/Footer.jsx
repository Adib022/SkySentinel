import { useState } from "react";
import { SplitHeading } from "./SplitHeading";
import { Reveal } from "./Reveal";
import { site } from "../data/site";
import { Placeholder } from "./Placeholder";
import { ArrowIcon } from "./ArrowIcon";
import { currentYear } from "../lib/utils";
import { LocalClock } from "./LocalClock";

export function Footer() {
  let [e, t] = useState(!1);
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-night pt-24 text-fg md:pt-36"
      aria-labelledby="contact-title"
    >
      <div className="frame">
        <div className="grid grid-cols-12 items-end gap-x-4 border-t border-fg/70 pt-3 md:gap-x-6">
          <span className="eyebrow col-span-3 md:col-span-2">§ 05</span>
          <span className="eyebrow col-span-9 md:col-span-10">Contact</span>
        </div>
        <div className="mt-16 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-24 md:gap-x-6">
          <div className="col-span-12 lg:col-span-7">
            <h2 id="contact-title" className="font-display text-headline">
              <SplitHeading text="Say hello —" className="block" />
              <SplitHeading
                text="I’d like that."
                className="block text-fg/45"
                delay={0.15}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-fg/70">
                I’m glad to hear about research opportunities, engineering
                projects, internships, or simply something you think I’d find
                interesting.
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 flex flex-col justify-end lg:col-span-5">
            <Reveal delay={0.1}>
              <span className="eyebrow text-fg/50">Email</span>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-b border-fg/30 pb-4">
                <a
                  href={`mailto:${site.email}`}
                  className="link-draw font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight break-all"
                >
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      (await navigator.clipboard.writeText(site.email),
                        t(!0),
                        setTimeout(() => t(!1), 2e3));
                    } catch {
                      window.location.href = `mailto:${site.email}`;
                    }
                  }}
                  className="eyebrow text-fg/60 transition-colors hover:text-fg"
                  aria-live="polite"
                >
                  {e ? `Copied ✓` : `Copy`}
                </button>
              </div>
              <ul className="mt-8">
                {site.socials.map((e) => (
                  <li className="border-b border-fg/15" key={e.label}>
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <span className="text-base">{e.label}</span>
                      <span className="flex items-baseline gap-3 text-sm text-fg/50 transition-colors group-hover:text-fg">
                        <span>
                          <Placeholder>{e.handle}</Placeholder>
                        </span>
                        <ArrowIcon className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {site.cv && (
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line mt-8 inline-block text-sm text-fg/70 hover:text-fg"
                >
                  Download CV (PDF)
                </a>
              )}
            </Reveal>
          </div>
        </div>
        <div className="mt-28 grid grid-cols-2 gap-y-4 border-t border-fg/15 py-6 text-xs text-fg/50 md:grid-cols-4">
          <span>
            {`© `}
            {currentYear}
            {` `}
            {site.name}
          </span>
          <span className="text-right md:text-left">
            {site.city}
            {` `}
            <LocalClock />
          </span>
          <span className="hidden md:block">{`Set in Archivo, Inter Tight & JetBrains Mono`}</span>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
              })
            }
            className="col-span-2 justify-self-start transition-colors hover:text-fg md:col-span-1 md:justify-self-end"
          >
            Back to top ↑
          </button>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden"
      >
        <p className="frame -mb-[0.06em] mt-4 whitespace-nowrap font-display text-[clamp(4rem,16.5vw,19rem)] leading-[0.8] tracking-[-0.04em] text-fg/[0.05]">
          {site.firstName}
          {` `}
          {site.lastName}
        </p>
      </div>
    </footer>
  );
}
