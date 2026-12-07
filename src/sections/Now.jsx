import { SectionRule } from "../components/SectionRule";
import { formatDate } from "../lib/journal";
import { now } from "../data/now";
import { SplitHeading } from "../components/SplitHeading";
import { Reveal } from "../components/Reveal";
import { site } from "../data/site";
import { Placeholder } from "../components/Placeholder";

export function Now() {
  return (
    <section
      id="now"
      aria-labelledby="now-title"
      className="pb-28 pt-28 md:pb-44 md:pt-44"
    >
      <SectionRule
        index="04"
        label="Now"
        aside={`Updated ${formatDate(now.updated, `short`)}`}
      />
      <div className="frame mt-12 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-20">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2
              id="now-title"
              className="font-display text-headline tracking-[-0.025em]"
            >
              <SplitHeading text="Right now" className="block" />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-fg-soft">
                {now.intro}
              </p>
              <dl className="eyebrow mt-10 grid max-w-xs grid-cols-2 gap-y-2 text-mute">
                <dt>Last updated</dt>
                <dd className="text-fg">
                  <time dateTime={now.updated}>{formatDate(now.updated)}</time>
                </dd>
                <dt>Based in</dt>
                <dd className="text-fg">
                  {now.location}
                  {`, `}
                  {site.country}
                </dd>
              </dl>
            </Reveal>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          {now.groups.map((e, t) => (
            <Reveal
              delay={t * 0.05}
              className="grid grid-cols-12 gap-x-4 border-t border-fg py-8 first:pt-6"
              key={e.label}
            >
              <h3 className="col-span-12 mb-4 font-display text-2xl sm:col-span-4 sm:mb-0">
                {e.label}
              </h3>
              <ul className="col-span-12 space-y-4 sm:col-span-8">
                {e.items.map((e, t) => (
                  <li className="flex gap-4" key={t}>
                    <span
                      aria-hidden
                      className="mt-2.5 h-px w-4 shrink-0 bg-fg"
                    />
                    <div>
                      <p className="text-lg leading-snug">
                        <Placeholder>{e.title}</Placeholder>
                      </p>
                      {e.note && (
                        <p className="mt-1 text-sm text-mute">
                          <Placeholder>{e.note}</Placeholder>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
