import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Link } from "react-router-dom";
import { SectionRule } from "../components/SectionRule";
import { pad2 } from "../lib/utils";
import { projects } from "../data/projects";
import { SplitHeading } from "../components/SplitHeading";
import { Reveal } from "../components/Reveal";
import { Placeholder } from "../components/Placeholder";
import { ArrowIcon } from "../components/ArrowIcon";
import { Figure } from "../components/Figure";

export function Work() {
  let [e, t] = useState(null),
    n = useMotionValue(0),
    r = useMotionValue(0),
    a = useSpring(n, {
      stiffness: 180,
      damping: 24,
      mass: 0.6,
    }),
    s = useSpring(r, {
      stiffness: 180,
      damping: 24,
      mass: 0.6,
    });
  return (
    <section id="work" aria-labelledby="work-title" className="pt-28 md:pt-44">
      <SectionRule
        index="02"
        label="Selected work"
        aside={`(${pad2(projects.length)})`}
      />
      <div className="frame">
        <div className="mt-12 grid grid-cols-12 gap-6 md:mt-20">
          <h2
            id="work-title"
            className="col-span-12 font-display text-headline tracking-[-0.025em] lg:col-span-9"
          >
            <SplitHeading text="Things I’ve built," className="block" />
            <SplitHeading
              text={`simulated & made.`}
              className="block text-mute"
              delay={0.12}
            />
          </h2>
          <Reveal
            className="col-span-12 self-end text-fg-soft lg:col-span-3"
            delay={0.2}
          >
            <p className="max-w-[32ch] leading-relaxed">
              Engineering projects, computational experiments and a few things
              made purely for the joy of it. Each one opens into a full
              write-up.
            </p>
          </Reveal>
        </div>
        <ul
          className="group/list relative mt-16 border-t border-fg md:mt-24"
          onMouseMove={(e) => {
            (n.set(e.clientX), r.set(e.clientY));
          }}
          onMouseLeave={() => t(null)}
        >
          {projects.map((n, r) => (
            <Reveal
              as="li"
              delay={r * 0.06}
              className="border-b border-line"
              key={n.slug}
            >
              <Link
                to={`/work/${n.slug}`}
                onMouseEnter={() => t(r)}
                onFocus={() => t(null)}
                className={`group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 py-7 transition-opacity duration-500 md:gap-x-6 md:py-9 ${e !== null && e !== r ? `md:opacity-30` : ``}`}
              >
                <span className="col-span-2 font-mono text-xs text-mute md:col-span-1">
                  {pad2(r + 1)}
                </span>
                <span className="col-span-10 md:col-span-6">
                  <span className="block font-display text-title tracking-[-0.02em] transition-transform duration-700 ease-[var(--ease-expo)] md:group-hover:translate-x-4">
                    {n.title}
                  </span>
                  <span className="mt-2 block text-fg-soft md:hidden">
                    {n.kicker}
                  </span>
                </span>
                <span className="col-span-3 hidden text-fg-soft md:block">
                  {n.kicker}
                </span>
                <span className="col-span-10 col-start-3 flex items-baseline justify-between gap-4 md:col-span-2 md:col-start-auto">
                  <span className="eyebrow text-mute">
                    {n.category}
                    <span className="mt-1 block normal-case tracking-normal">
                      <Placeholder>{n.year}</Placeholder>
                    </span>
                  </span>
                  <ArrowIcon className="text-lg transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
      <motion.div
        aria-hidden
        style={{
          x: a,
          y: s,
        }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
      >
        <AnimatePresence>
          {e !== null && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.85,
                rotate: -4,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
              }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute -left-36 -top-28 w-72 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
              key={e}
            >
              <Figure
                {...projects[e].cover}
                ratio="4 / 3"
                showCaption={!1}
                priority
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
