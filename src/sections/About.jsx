import { Reveal } from "../components/Reveal";
import { Placeholder } from "../components/Placeholder";
import { SectionRule } from "../components/SectionRule";
import { about } from "../data/site";
import { Figure } from "../components/Figure";
import { pad2 } from "../lib/utils";

export function CvList({ title: e, items: t }) {
  return t.length ? (
    <div className="mt-20">
      <h3 className="eyebrow mb-4 text-mute">{e}</h3>
      <ul className="border-t border-fg">
        {t.map((e, t) => (
          <Reveal
            as="li"
            delay={t * 0.05}
            className="grid grid-cols-12 gap-x-4 gap-y-1 border-b border-line py-5"
            key={t}
          >
            <span className="col-span-12 font-mono text-xs text-mute tabular-nums sm:col-span-3 sm:pt-1.5">
              <Placeholder>{e.period}</Placeholder>
            </span>
            <div className="col-span-12 sm:col-span-9">
              <p className="font-display text-2xl leading-tight">
                <Placeholder>{e.title}</Placeholder>
              </p>
              <p className="mt-1 text-fg-soft">
                <Placeholder>{e.detail}</Placeholder>
              </p>
              {e.notes && (
                <p className="mt-2 text-sm text-mute">
                  <Placeholder>{e.notes}</Placeholder>
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  ) : null;
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="pt-24 md:pt-40"
    >
      <SectionRule index="01" label="About" aside="Who I am" />
      <div className="frame">
        <Reveal>
          <h2 id="about-title" className="sr-only">
            About
          </h2>
          <p className="mt-12 max-w-[26ch] font-display text-lede indent-[16.66%] tracking-[-0.01em] md:mt-20 md:max-w-[34ch] lg:text-[clamp(2.25rem,3.4vw,3.6rem)]">
            {about.statement}
          </p>
        </Reveal>
        <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-32">
          {about.portrait.src && (
            <div className="col-span-12 sm:col-span-6 lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <Reveal>
                  <Figure {...about.portrait} ratio="4 / 5" index="Pl. 1" />
                </Reveal>
              </div>
            </div>
          )}
          <div
            className={`col-span-12 ${about.portrait.src ? `lg:col-span-7 lg:col-start-6` : `lg:col-span-9 lg:col-start-4`}`}
          >
            <div
              className={`space-y-6 text-lg leading-[1.6] text-fg-soft md:columns-2 md:gap-10 md:space-y-0 [&>*]:break-inside-avoid md:[&>*+*]:mt-6`}
            >
              {about.paragraphs.map((e, t) => (
                <Reveal delay={t * 0.05} key={t}>
                  <p>{e}</p>
                </Reveal>
              ))}
            </div>
            <CvList title="Education" items={about.education} />
            <CvList title="Experience" items={about.experience} />
            <CvList title="Certifications" items={about.certifications} />
            <Reveal className="mt-16">
              <h3 className="eyebrow mb-4 text-mute">Toolkit</h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-2 border-t border-fg pt-5 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight">
                {about.toolkit.map((e, t) => (
                  <li className="flex items-baseline gap-2" key={e}>
                    {e}
                    {t < about.toolkit.length - 1 && (
                      <span className="text-mute">/</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="mt-24">
              <h3 className="eyebrow mb-4 text-mute">What I enjoy exploring</h3>
              <ol className="grid border-t border-fg sm:grid-cols-2">
                {about.interests.map((e, t) => (
                  <Reveal
                    as="li"
                    delay={(t % 2) * 0.08}
                    className={`border-b border-line py-7 sm:pr-8 ${t % 2 ? `sm:border-l sm:pl-8` : ``}`}
                    key={e.title}
                  >
                    <span className="font-mono text-[11px] text-signal">
                      {pad2(t + 1)}
                    </span>
                    <p className="mt-6 font-display text-[1.9rem] leading-none">
                      {e.title}
                    </p>
                    <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed text-fg-soft">
                      {e.text}
                    </p>
                  </Reveal>
                ))}
              </ol>
            </div>
            <Reveal className="mt-24">
              <h3 className="eyebrow mb-6 text-mute">On learning</h3>
              <blockquote>
                <p className="font-display text-[clamp(1.9rem,3vw,3rem)] leading-[1.05] tracking-[-0.025em]">
                  “{about.philosophy.quote}”
                </p>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-fg-soft">
                  {about.philosophy.text}
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
