import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

export function useHashScroll() {
  let { hash: e, key: t, pathname: n } = useLocation(),
    r = useRef(n);
  useEffect(() => {
    let t = r.current === n;
    if (((r.current = n), !e)) return;
    let i = 0,
      a = 0,
      o = () => {
        let n = document.getElementById(decodeURIComponent(e.slice(1)));
        n
          ? n.scrollIntoView({
              behavior: t ? `smooth` : `auto`,
              block: `start`,
            })
          : a++ < 120 && (i = requestAnimationFrame(o));
      },
      s = window.setTimeout(o, t ? 0 : 520);
    return () => {
      (clearTimeout(s), cancelAnimationFrame(i));
    };
  }, [t]);
}
