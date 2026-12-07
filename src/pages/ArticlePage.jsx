import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useParams, Link } from "react-router-dom";
import { useScroll, useSpring, motion } from "framer-motion";
import { getArticle, articles, formatDate } from "../lib/journal";
import { useMeta } from "../lib/useMeta";
import NotFound from "./NotFound";
import { ArrowIcon } from "../components/ArrowIcon";
import { SampleBadge } from "../components/SampleBadge";
import { SplitHeading } from "../components/SplitHeading";
import { Reveal } from "../components/Reveal";
import { Figure } from "../components/Figure";
import { site } from "../data/site";

export default function ArticlePage() {
  let { slug: i = `` } = useParams(),
    b = getArticle(i);
  useMeta(b?.title, b?.excerpt);
  let { scrollYProgress: x } = useScroll(),
    S = useSpring(x, {
      stiffness: 200,
      damping: 40,
    });
  if (!b) return <NotFound />;
  let C = articles.indexOf(b),
    w = articles[C - 1],
    T = articles[C + 1];
  return (
    <article className="pb-32 md:pb-44">
      <motion.div
        aria-hidden
        style={{
          scaleX: S,
        }}
        className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-signal"
      />
      <header className="frame pt-28 md:pt-36">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <Link
            to="/journal"
            className="eyebrow group inline-flex items-center gap-2"
          >
            <ArrowIcon
              dir="w"
              className="transition-transform duration-500 group-hover:-translate-x-1"
            />
            Journal
          </Link>
          <span className="eyebrow text-mute">{b.category}</span>
        </div>
        <div className="mx-auto mt-14 max-w-5xl text-center md:mt-24">
          <div className="eyebrow flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-mute">
            <time dateTime={b.date}>{formatDate(b.date)}</time>
            <span aria-hidden>·</span>
            <span>
              {b.readingMinutes}
              {` min read`}
            </span>
            {b.sample && (
              <>
                <span aria-hidden>·</span>
                <SampleBadge />
              </>
            )}
          </div>
          <h1 className="mt-8 font-display text-[clamp(3rem,7.5vw,7.5rem)] leading-[0.92] tracking-[-0.03em] text-balance">
            <SplitHeading text={b.title} immediate delay={0.1} />
          </h1>
          <Reveal delay={0.35}>
            <p className="mx-auto mt-8 max-w-[46ch] text-xl leading-snug text-fg-soft text-balance">
              {b.excerpt}
            </p>
          </Reveal>
        </div>
      </header>
      {b.cover && (
        <Reveal className="frame mt-16 md:mt-24" delay={0.4}>
          <Figure
            src={b.cover}
            alt={b.coverAlt || ``}
            ratio="16 / 9"
            showCaption={!1}
            priority
          />
        </Reveal>
      )}
      <div className="frame mt-16 grid grid-cols-12 gap-x-6 md:mt-24">
        <aside className="col-span-12 mb-10 lg:col-span-3 lg:mb-0">
          <div className="eyebrow space-y-1 border-t border-fg pt-3 text-mute lg:sticky lg:top-24">
            <p>
              {`By `}
              <span className="text-fg">{site.name}</span>
            </p>
            <p>{b.category}</p>
          </div>
        </aside>
        <Reveal
          className="col-span-12 lg:col-span-7 lg:col-start-4"
          delay={0.45}
        >
          <div className="article max-w-[38rem]">
            <Markdown remarkPlugins={[remarkGfm]}>{b.body}</Markdown>
          </div>
        </Reveal>
      </div>
      <nav
        aria-label="More from the journal"
        className="frame mt-32 grid grid-cols-1 border-t border-fg md:grid-cols-2"
      >
        {[
          {
            a: T,
            label: `Previous entry`,
            dir: `w`,
          },
          {
            a: w,
            label: `Next entry`,
            dir: `e`,
          },
        ].map(({ a: e, label: t, dir: n }) =>
          e ? (
            <Link
              to={`/journal/${e.slug}`}
              className={`group block border-b border-line py-8 md:border-b-0 ${n === `e` ? `md:border-l md:pl-8 md:text-right` : `md:pr-8`}`}
              key={t}
            >
              <span className="eyebrow text-mute">{t}</span>
              <span
                className={`mt-4 flex items-baseline gap-3 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight ${n === `e` ? `md:justify-end` : ``}`}
              >
                {n === `w` && (
                  <ArrowIcon
                    dir="w"
                    className="shrink-0 text-[0.6em] transition-transform duration-500 group-hover:-translate-x-1"
                  />
                )}
                <span className="link-draw">{e.title}</span>
                {n === `e` && (
                  <ArrowIcon
                    dir="e"
                    className="shrink-0 text-[0.6em] transition-transform duration-500 group-hover:translate-x-1"
                  />
                )}
              </span>
            </Link>
          ) : (
            <span className="hidden md:block" key={t} />
          ),
        )}
      </nav>
    </article>
  );
}
