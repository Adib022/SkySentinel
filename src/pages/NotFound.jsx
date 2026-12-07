import { Link } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { ArrowIcon } from "../components/ArrowIcon";

function NotFound() {
  return (
    useMeta(`Page not found`),
    (
      <section className="frame flex min-h-[80svh] flex-col justify-end pb-24 pt-40">
        <p className="eyebrow text-mute">Error 404 — flow separated</p>
        <h1 className="mt-6 font-display text-display tracking-[-0.03em]">
          {`Lost `}
          <span className="text-mute">lift.</span>
        </h1>
        <p className="mt-8 max-w-[40ch] text-lg text-fg-soft">
          The page you were looking for doesn’t exist, or it has moved somewhere
          else.
        </p>
        <Link
          to="/"
          className="group mt-10 inline-flex w-fit items-center gap-3 border-b border-fg pb-1.5"
        >
          <ArrowIcon
            dir="w"
            className="transition-transform duration-500 group-hover:-translate-x-1"
          />
          Back to the start
        </Link>
      </section>
    )
  );
}

export default NotFound;
