import { Link } from "react-router-dom";
import { articles, featuredArticle } from "../lib/journal";
import { SectionRule } from "../components/SectionRule";
import { SplitHeading } from "../components/SplitHeading";
import { Reveal } from "../components/Reveal";
import { pad2 } from "../lib/utils";
import { ArrowIcon } from "../components/ArrowIcon";
import { FeaturedArticle } from "../components/FeaturedArticle";
import { ArticleRow } from "../components/ArticleRow";

export function JournalPreview() {
  let e = articles.filter((e) => e !== featuredArticle).slice(0, 3);
  return (
    <section
      id="journal"
      aria-labelledby="journal-title"
      className="pt-28 md:pt-44"
    >
      <SectionRule index="03" label="Journal" aside="Writing" />
      <div className="frame">
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 md:mt-20">
          <h2
            id="journal-title"
            className="font-display text-headline tracking-[-0.025em]"
          >
            <SplitHeading text="Notes, essays" className="block" />
            <SplitHeading
              text={`& field reports.`}
              className="block text-mute"
              delay={0.12}
            />
          </h2>
          <Reveal delay={0.2}>
            <Link
              to="/journal"
              className="group inline-flex items-center gap-3 border-b border-fg pb-1.5 text-base"
            >
              All entries ({pad2(articles.length)})
              <ArrowIcon
                dir="e"
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
        {featuredArticle && (
          <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-24">
            <Reveal className="col-span-12 lg:col-span-7">
              <FeaturedArticle article={featuredArticle} />
            </Reveal>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <p className="eyebrow border-b border-fg pb-3 text-mute">
                Recently
              </p>
              <ul>
                {e.map((e, t) => (
                  <Reveal
                    as="li"
                    delay={t * 0.06}
                    className="border-b border-line"
                    key={e.slug}
                  >
                    <ArticleRow article={e} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
