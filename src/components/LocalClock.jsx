import { useEffect, useState } from "react";
import { getLocalTime } from "../lib/utils";
import { site } from "../data/site";

export function LocalClock({ dotClassName: e = `text-signal` }) {
  let [t, n] = useState(getLocalTime);
  return (
    useEffect(() => {
      let e = setInterval(() => n(getLocalTime()), 15e3);
      return () => clearInterval(e);
    }, []),
    (
      <span>
        <span className="sr-only">
          {`Local time in `}
          {site.city}
          {`: `}
        </span>
        {t}
        <span className={`animate-pulse ${e}`} aria-hidden>
          {` `}●
        </span>
        {` `}GMT+6
      </span>
    )
  );
}
