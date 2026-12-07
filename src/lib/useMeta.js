import { useEffect } from "react";
import { site } from "../data/site";

export function setMeta(e, t, n) {
  let r = document.head.querySelector(e);
  if (!r) {
    r = document.createElement(`meta`);
    let [, t, n] = e.match(/\[(\w+)="([^"]+)"\]/) ?? [];
    (t && n && r.setAttribute(t, n), document.head.appendChild(r));
  }
  r.setAttribute(t, n);
}

export function useMeta(e, t) {
  useEffect(() => {
    let n = e
        ? `${e} — ${site.name}`
        : `${site.name} — ${site.role} at ${site.institutionShort}`,
      r = t || site.description;
    ((document.title = n),
      setMeta(`meta[name="description"]`, `content`, r),
      setMeta(`meta[property="og:title"]`, `content`, n),
      setMeta(`meta[property="og:description"]`, `content`, r));
  }, [e, t]);
}
