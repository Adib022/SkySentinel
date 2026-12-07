import { Link, useParams } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { Placeholder } from "../components/Placeholder";
import { getProject, projects } from "../data/projects";
import { useMeta } from "../lib/useMeta";
import NotFound from "./NotFound";
import { pad2 } from "../lib/utils";
import { ArrowIcon } from "../components/ArrowIcon";
import { SplitHeading } from "../components/SplitHeading";
import { Figure } from "../components/Figure";

export function ProjectSection({ index: e, title: t, children: n }) {
  return (
    <Reveal className="grid grid-cols-12 gap-x-6 gap-y-5 border-t border-fg pt-5">
      <h2 className="col-span-12 flex gap-4 md:col-span-4 lg:col-span-3">
        <span className="font-mono text-[11px] text-mute">{e}</span>
        <span className="eyebrow">{t}</span>
      </h2>
      <div className="col-span-12 md:col-span-8 lg:col-span-7 lg:col-start-5">
        {n}
      </div>
    </Reveal>
  );
}

export function Paragraphs({ items: e }) {
  return (
    <div className="space-y-5 text-lg leading-[1.65] text-fg-soft">
      {e.map((e, t) => (
        <p key={t}>
          <Placeholder>{e}</Placeholder>
        </p>
      ))}
    </div>
  );
}

function ProjectPage() {
  let { slug: e = `` } = useParams(),
    t = getProject(e);
  if ((useMeta(t?.title, t ? `${t.title} — ${t.kicker}.` : void 0), !t))
    return <NotFound />;
  let n = projects.indexOf(t),
    r = projects[(n + 1) % projects.length],
    i = [
      [`Category`, t.category],
      [`Year`, t.year],
      [`Status`, t.status],
      [`My role`, t.role],
      [`Team`, t.team],
      [`Sheet`, `${pad2(n + 1)} of ${pad2(projects.length)}`],
    ];
  return (
    <article>
      <header className="frame pt-28 md:pt-36">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <Link
            to="/#work"
            className="eyebrow group inline-flex items-center gap-2"
          >
            <ArrowIcon
              dir="w"
              className="transition-transform duration-500 group-hover:-translate-x-1"
            />
            All work
          </Link>
          <span className="eyebrow text-mute">
            {`Project `}
            {pad2(n + 1)}
          </span>
        </div>
        <div className="mt-10 md:mt-16">
          <h1 className="font-display text-[clamp(3.5rem,12vw,12rem)] leading-[0.85] tracking-[-0.035em]">
            <SplitHeading text={t.title} immediate delay={0.1} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-6 text-[clamp(1.25rem,1.9vw,1.75rem)] text-fg-soft md:pl-[8.33%]">
              {t.kicker}
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-20">
          <Reveal className="col-span-12 lg:col-span-6" delay={0.35}>
            <p className="text-[1.35rem] leading-[1.45] tracking-[-0.01em] md:text-[1.6rem]">
              <Placeholder>{t.summary}</Placeholder>
            </p>
          </Reveal>
          <Reveal
            className="col-span-12 lg:col-span-5 lg:col-start-8"
            delay={0.45}
          >
            <dl className="grid grid-cols-2 border-l border-t border-fg sm:grid-cols-3">
              {i.map(([e, t]) => (
                <div
                  className="border-b border-r border-fg px-3 py-2.5"
                  key={e}
                >
                  <dt className="eyebrow text-[10px] text-mute">{e}</dt>
                  <dd className="mt-1 text-sm leading-snug">
                    <Placeholder>{t}</Placeholder>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>
      <Reveal className="frame mt-16 md:mt-24" delay={0.5}>
        <Figure {...t.cover} priority index="Fig. 1" sizes="100vw" />
      </Reveal>
      {t.figures && t.figures.length > 0 && (
        <section aria-label="Key figures" className="frame mt-16 md:mt-24">
          <dl
            className={`grid grid-cols-2 border-t border-fg ${t.figures.length > 3 ? `lg:grid-cols-4` : `lg:grid-cols-3`}`}
          >
            {t.figures.map((e, t) => (
              <Reveal
                delay={t * 0.06}
                className={`flex flex-col-reverse justify-end border-b border-line py-6 pr-4 lg:border-b-0 ${t % 2 ? `border-l pl-4 lg:pl-6` : ``} ${t > 0 && t % 2 == 0 ? `lg:border-l lg:pl-6` : ``}`}
                key={e.label}
              >
                <dt className="mt-3 max-w-[26ch] text-sm text-mute">
                  {e.label}
                </dt>
                <dd className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-[-0.02em] tabular-nums">
                  {e.value}
                  {e.unit && (
                    <span className="ml-1.5 font-sans text-[0.28em] tracking-normal text-fg-soft">
                      {e.unit}
                    </span>
                  )}
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>
      )}
      <div className="frame mt-24 space-y-24 md:mt-36 md:space-y-32">
        <ProjectSection index="01" title="Overview">
          <Paragraphs items={t.overview} />
        </ProjectSection>
        <ProjectSection index="02" title="My contribution">
          <Paragraphs items={t.contribution} />
        </ProjectSection>
        <ProjectSection index="03" title={`Tools & technologies`}>
          <ul className="flex flex-wrap gap-x-2 gap-y-3 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight">
            {t.tools.map((e, n) => (
              <li className="flex items-baseline gap-2" key={e}>
                <Placeholder>{e}</Placeholder>
                {n < t.tools.length - 1 && <span className="text-mute">/</span>}
              </li>
            ))}
          </ul>
        </ProjectSection>
        {t.gallery.length > 0 && (
          <section aria-labelledby="gallery-title">
            <Reveal className="grid grid-cols-12 gap-x-6 border-t border-fg pt-5">
              <h2
                id="gallery-title"
                className="col-span-12 flex gap-4 md:col-span-4 lg:col-span-3"
              >
                <span className="font-mono text-[11px] text-mute">04</span>
                <span className="eyebrow">{`Process & documentation`}</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-14">
              {t.gallery.map((e, t) => {
                let [n, r] = (e.ratio ?? `3 / 2`).split(`/`).map(Number),
                  i =
                    n / r >= 1.6
                      ? `col-span-12 lg:col-span-10 lg:col-start-2`
                      : t % 2 == 0
                        ? `col-span-12 sm:col-span-6 lg:col-span-5`
                        : `col-span-12 sm:col-span-6 lg:col-span-5 lg:col-start-8 lg:mt-32`;
                return (
                  <Reveal className={i} delay={(t % 2) * 0.1} key={t}>
                    <Figure {...e} index={`Fig. ${t + 2}`} />
                  </Reveal>
                );
              })}
            </div>
          </section>
        )}
        <ProjectSection index="05" title="Outcomes">
          <Paragraphs items={t.outcomes} />
        </ProjectSection>
        <ProjectSection index="06" title="What I learned">
          <Paragraphs items={t.learnings} />
        </ProjectSection>
        {t.links.length > 0 && (
          <ProjectSection index="07" title={`Links & resources`}>
            <ul className="border-t border-line">
              {t.links.map((e) => (
                <li className="border-b border-line" key={e.href}>
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-lg"
                  >
                    <span>{e.label}</span>
                    <span className="flex items-center gap-3 text-sm text-mute">
                      <span className="hidden sm:inline">
                        {e.href.replace(/^https?:\/\/(www\.)?/, ``)}
                      </span>
                      <ArrowIcon className="text-fg transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </ProjectSection>
        )}
      </div>
      <nav
        aria-label="Next project"
        className="frame mt-32 pb-32 md:mt-48 md:pb-44"
      >
        <Link
          to={`/work/${r.slug}`}
          className="group block border-t border-fg pt-5"
        >
          <span className="eyebrow flex justify-between text-mute">
            <span>Next project</span>
            <span>{pad2(projects.indexOf(r) + 1)}</span>
          </span>
          <span className="mt-8 flex items-end justify-between gap-6">
            <span className="font-display text-[clamp(3rem,10vw,10rem)] leading-[0.85] tracking-[-0.03em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-4">
              {r.title}
            </span>
            <ArrowIcon
              dir="e"
              className="mb-[1vw] shrink-0 text-[clamp(2rem,5vw,5rem)] transition-transform duration-700 group-hover:translate-x-2"
            />
          </span>
          <span className="mt-4 block text-lg text-fg-soft">{r.kicker}</span>
        </Link>
      </nav>
    </article>
  );
}

export default ProjectPage;
