import { Fragment } from "react";
import { splitPlaceholders } from "../lib/utils";

export function Placeholder({ children: e }) {
  let t = splitPlaceholders(e);
  return (
    <>
      {t.map((e, t) =>
        t % 2 ? (
          <span
            className="fill"
            title="Placeholder — edit in src/content"
            key={t}
          >
            {e}
          </span>
        ) : (
          <Fragment key={t}>{e}</Fragment>
        ),
      )}
    </>
  );
}
