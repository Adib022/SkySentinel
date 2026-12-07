import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { site } from "../data/site";
import { LocalClock } from "./LocalClock";

export const navItems = [
  {
    label: `About`,
    to: `/#about`,
    index: `01`,
  },
  {
    label: `Work`,
    to: `/#work`,
    index: `02`,
  },
  {
    label: `Journal`,
    to: `/journal`,
    index: `03`,
  },
  {
    label: `Now`,
    to: `/#now`,
    index: `04`,
  },
  {
    label: `Contact`,
    to: `#contact`,
    index: `05`,
  },
];

export const easeHeader = [0.16, 1, 0.3, 1];

export function Header() {
  let [e, t] = useState(!1),
    [n, r] = useState(!1),
    { pathname: o } = useLocation(),
    { scrollY: s } = useScroll();
  (useMotionValueEvent(s, `change`, (e) => {
    let t = s.getPrevious() ?? 0;
    r(e > 240 && e > t + 2 ? !0 : e < t - 2 ? !1 : n);
  }),
    useEffect(() => {
      document.body.style.overflow = e ? `hidden` : ``;
      let n = (e) => e.key === `Escape` && t(!1);
      return (
        window.addEventListener(`keydown`, n),
        () => window.removeEventListener(`keydown`, n)
      );
    }, [e]));
  let u = (e) => (e.startsWith(`/journal`) ? o.startsWith(`/journal`) : !1);
  return (
    <>
      <motion.header
        animate={{
          y: n && !e ? `-110%` : `0%`,
        }}
        transition={{
          duration: 0.6,
          ease: easeHeader,
        }}
        className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
      >
        <div className="frame flex items-center justify-between py-5 md:grid md:grid-cols-12 md:gap-6">
          <Link
            to="/"
            onClick={() => t(!1)}
            className="group col-span-3 flex items-center gap-3"
            aria-label={`${site.name} — home`}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current font-mono text-[10px] tracking-wider transition-colors duration-500 group-hover:bg-white group-hover:text-black">
              {site.initials}
            </span>
            <span className="text-sm font-medium tracking-tight">
              {site.name}
            </span>
          </Link>
          <nav aria-label="Primary" className="col-span-6 hidden md:block">
            <ul className="flex justify-center gap-7 text-sm">
              {navItems.map((e) => (
                <li key={e.label}>
                  <Link
                    to={e.to}
                    className={`group inline-flex items-baseline gap-1.5 ${u(e.to) ? `` : `opacity-80 hover:opacity-100`}`}
                    aria-current={u(e.to) ? `page` : void 0}
                  >
                    <span className="font-mono text-[9px] opacity-60">
                      {e.index}
                    </span>
                    <span
                      className={`link-draw ${u(e.to) ? `bg-[length:100%_1px]` : ``}`}
                    >
                      {e.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-3 hidden justify-end text-right font-mono text-[11px] tracking-wide md:flex">
            <span className="opacity-80">
              {site.city}
              {` — `}
              <LocalClock dotClassName="text-current" />
            </span>
          </div>
          <button
            type="button"
            onClick={() => t((e) => !e)}
            className="eyebrow relative z-10 -mr-2 px-2 py-2 md:hidden"
            aria-expanded={e}
            aria-controls="mobile-menu"
          >
            {e ? `Close` : `Menu`}
          </button>
        </div>
      </motion.header>
      <AnimatePresence>
        {e && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{
              clipPath: `inset(0 0 100% 0)`,
            }}
            animate={{
              clipPath: `inset(0 0 0% 0)`,
            }}
            exit={{
              clipPath: `inset(0 0 100% 0)`,
            }}
            transition={{
              duration: 0.7,
              ease: easeHeader,
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-night px-5 pb-8 pt-24 text-fg md:hidden"
          >
            <nav aria-label="Mobile">
              <ul>
                {navItems.map((e, n) => (
                  <motion.li
                    initial={{
                      opacity: 0,
                      y: 30,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.15 + n * 0.05,
                      duration: 0.8,
                      ease: easeHeader,
                    }}
                    className="border-b border-fg/15"
                    key={e.label}
                  >
                    <Link
                      to={e.to}
                      onClick={() => t(!1)}
                      className="flex items-baseline gap-4 py-3"
                    >
                      <span className="font-mono text-[10px] text-fg/50">
                        {e.index}
                      </span>
                      <span className="font-display text-[3.25rem] leading-none">
                        {e.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="eyebrow flex justify-between text-fg/60">
              <span>
                {site.city}
                {`, `}
                {site.country}
              </span>
              <LocalClock />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
