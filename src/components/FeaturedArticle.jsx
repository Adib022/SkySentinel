import { Link } from "react-router-dom";
import { Figure } from "./Figure";
import { formatDate } from "../lib/journal";
import { SampleBadge } from "./SampleBadge";

export function FeaturedArticle({ article: e, headingLevel: t = `h3` }) {
  let Tag = t;
  return (
    <Link to={`/journal/${e.slug}`} className="group block">
      <div className="overflow-hidden">
        <div className="transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.02]">
          <Figure
            src={e.cover}
            alt={e.coverAlt || `Cover image for “${e.title}”`}
            ratio="16 / 10"
            showCaption={!1}
          />
        </div>
      </div>
      <div className="eyebrow mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-mute">
        <span className="text-fg">Lead story</span>
        <span>{e.category}</span>
        <span aria-hidden>/</span>
        <time dateTime={e.date}>{formatDate(e.date)}</time>
        <span aria-hidden>/</span>
        <span>
          {e.readingMinutes}
          {` min read`}
        </span>
        {e.sample && <SampleBadge />}
      </div>
      <Tag className="mt-4 font-display text-[clamp(2.4rem,4.4vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
        <span className="link-draw">{e.title}</span>
      </Tag>
      <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-fg-soft">
        {e.excerpt}
      </p>
    </Link>
  );
}
