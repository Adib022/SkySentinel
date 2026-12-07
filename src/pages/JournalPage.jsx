import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMeta } from "../lib/useMeta";
import { JOURNAL_CATEGORIES, articles, featuredArticle } from "../lib/journal";
import { pad2 } from "../lib/utils";
import { SplitHeading } from "../components/SplitHeading";
import { Reveal } from "../components/Reveal";
import { FeaturedArticle } from "../components/FeaturedArticle";
import { ArticleRow } from "../components/ArticleRow";

export const categoryBlurbs = {
  All: `Everything, newest first.`,
  Essay: `Longer pieces — arguments, reflections and things worked out in writing.`,
  Travel: `Places, journeys and what they left behind.`,
  Technical: `Explanations, methods and notes from the workbench.`,
  Notes: `Short observations and ideas in progress.`,
};

function JournalPage() {
  useMeta(
    `Journal`,
    `Personal essays, travel writing, technical articles and observations.`,
  );
  let [e, t] = useState(`All`),
    n = e === `All` ? articles : articles.filter((t) => t.category === e),
    r = e === `All` ? featuredArticle : n[0],
    a = n.filter((e) => e !== r),
    o = Object.fromEntries(
      JOURNAL_CATEGORIES.map((e) => [
        e,
        articles.filter((t) => t.category === e).length,
      ]),
    );
  return (
    <div className="pt-28 md:pt-32">
      <header className="frame">
        <div className="eyebrow grid grid-cols-2 border-b border-fg pb-3 md:grid-cols-4">
          <span>The Journal</span>
          <span className="text-right md:text-left">Vol. 01</span>
          <span className="hidden md:block">
            {pad2(articles.length)}
            {` entries`}
          </span>
          <span className="hidden text-right md:block">
            Essays · Travel · Technical · Notes
          </span>
        </div>
        <h1 className="mt-6 text-center font-display text-[clamp(5rem,24vw,25rem)] leading-[0.8] tracking-[-0.045em]">
          <SplitHeading text="Journal" immediate delay={0.1} />
        </h1>
        <Reveal delay={0.35}>
          <p className="mx-auto mt-8 max-w-[44ch] text-center text-[clamp(1.15rem,1.6vw,1.4rem)] leading-snug text-fg-soft">
            Personal essays, travel writing, technical articles and things
            noticed in passing.
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <div
            role="tablist"
            aria-label="Filter by category"
            className="mt-14 flex flex-wrap justify-center gap-x-1 gap-y-2 border-y border-line py-3"
          >
            {[`All`, ...JOURNAL_CATEGORIES].map((n) => (
              <button
                role="tab"
                aria-selected={e === n}
                onClick={() => t(n)}
                className={`relative rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${e === n ? `text-ground` : `text-fg-soft hover:text-fg`}`}
                key={n}
              >
                {e === n && (
                  <motion.span
                    layoutId="journal-pill"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{
                      type: `spring`,
                      stiffness: 400,
                      damping: 34,
                    }}
                  />
                )}
                <span className="relative">
                  {n}
                  <sup className="ml-1 font-mono text-[9px] opacity-60">
                    {n === `All` ? articles.length : o[n]}
                  </sup>
                </span>
              </button>
            ))}
          </div>
        </Reveal>
        <p className="mt-4 text-center text-sm text-mute" aria-live="polite">
          {categoryBlurbs[e]}
        </p>
      </header>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -8,
          }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="frame mt-16 pb-32 md:mt-24 md:pb-44"
          role="tabpanel"
          key={e}
        >
          {r ? (
            <>
              <div className="grid grid-cols-12 gap-x-6 gap-y-12">
                <div className="col-span-12 lg:col-span-8">
                  <FeaturedArticle article={r} headingLevel="h2" />
                </div>
                {a[0] && (
                  <aside className="col-span-12 lg:col-span-4 lg:border-l lg:border-line lg:pl-6">
                    <p className="eyebrow border-b border-fg pb-3 text-mute">
                      Also in this issue
                    </p>
                    <ArticleRow article={a[0]} index="02" />
                  </aside>
                )}
              </div>
              {a.length > 1 && (
                <div className="mt-24">
                  <p className="eyebrow border-b border-fg pb-3 text-mute">
                    Archive
                  </p>
                  <ul className="grid md:grid-cols-2 md:gap-x-12">
                    {a.slice(1).map((e, t) => (
                      <li className="border-b border-line" key={e.slug}>
                        <ArticleRow article={e} index={pad2(t + 3)} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <p className="py-24 text-center font-display text-3xl text-mute">
              Nothing here yet — soon.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default JournalPage;
