import { useState } from "react";

export function Figure({
  src: e,
  alt: t,
  caption: n,
  ratio: r = `3 / 2`,
  className: i = ``,
  showCaption: a = !0,
  index: o,
  priority: s,
  sizes: c,
  plate: l,
}) {
  let [u, d] = useState(!1),
    [f, p] = useState(!1),
    m = !e || u,
    h = e;
  return (
    <figure className={i}>
      <div
        className={`relative w-full overflow-hidden ${l && !m ? `bg-white` : `bg-raised`}`}
        style={{
          aspectRatio: r,
        }}
      >
        {m ? (
          <div
            role="img"
            aria-label={`Placeholder: ${t}`}
            className="hatch absolute inset-0 flex flex-col justify-between p-4 text-mute"
          >
            <div className="flex justify-between">
              <span className="eyebrow">Image placeholder</span>
              <span className="eyebrow">{r.replace(/\s/g, ``)}</span>
            </div>
            <svg
              aria-hidden
              className="absolute inset-0 h-full w-full text-fg/10"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" />
              <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" />
            </svg>
            <span className="eyebrow relative max-w-[28ch] bg-raised/80 text-fg-soft">
              {t}
            </span>
          </div>
        ) : (
          <img
            src={h}
            alt={t}
            sizes={c}
            loading={s ? `eager` : `lazy`}
            fetchPriority={s ? `high` : `auto`}
            decoding="async"
            onLoad={() => p(!0)}
            onError={() => d(!0)}
            className={`absolute inset-0 h-full w-full ${l ? `object-contain brightness-[0.93]` : `object-cover`} transition-opacity duration-700 ${f ? `opacity-100` : `opacity-0`}`}
          />
        )}
      </div>
      {a && n && (
        <figcaption className="eyebrow mt-3 flex gap-3 text-mute normal-case tracking-normal">
          {o && <span className="shrink-0 whitespace-nowrap text-fg">{o}</span>}
          <span>{n}</span>
        </figcaption>
      )}
    </figure>
  );
}
