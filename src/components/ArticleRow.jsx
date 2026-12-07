import { Link } from "react-router-dom";
import { formatDate } from "../lib/journal";
import { SampleBadge } from "./SampleBadge";

export function ArticleRow({ article: e, index: t }) {
  return (
    <Link to={`/journal/${e.slug}`} className="group block py-6">
      <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-mute">
        {t && <span className="text-fg">{t}</span>}
        <span>{e.category}</span>
        <span aria-hidden>/</span>
        <time dateTime={e.date}>{formatDate(e.date, `short`)}</time>
        {e.sample && <SampleBadge />}
      </div>
      <h3 className="mt-3 font-display text-[clamp(1.6rem,2.2vw,2.1rem)] leading-[1.05] tracking-[-0.01em]">
        <span className="link-draw">{e.title}</span>
      </h3>
      <p className="mt-2 max-w-[48ch] text-[0.95rem] leading-relaxed text-fg-soft">
        {e.excerpt}
      </p>
    </Link>
  );
}
