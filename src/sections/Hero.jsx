import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { site } from "../data/site";
import { SplitHeading } from "../components/SplitHeading";
import { navItems } from "../components/Header";
import { ArrowIcon } from "../components/ArrowIcon";
import { Figure } from "../components/Figure";

export const easeHero = [0.16, 1, 0.3, 1];

export const heroFade = (e) => ({
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  transition: {
    duration: 1,
    ease: easeHero,
    delay: e,
  },
});

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative pt-24 md:pt-28">
      <div className="frame">
        <motion.div
          {...heroFade(0.1)}
          className="eyebrow grid grid-cols-2 gap-x-6 gap-y-1 border-b border-line pb-3 text-mute md:grid-cols-4"
        >
          <span>{site.name}</span>
          <span className="text-right md:text-left">{site.role}</span>
          <span className="hidden md:block">
            {site.institutionShort}
            {`, `}
            {site.city}
          </span>
          <span className="hidden text-right md:block">{site.coordinates}</span>
        </motion.div>
        <div className="relative mt-6 md:mt-10">
          <h1 className="font-display text-[23vw] leading-[0.82] tracking-[-0.035em] sm:text-display">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden>
              <SplitHeading
                text={site.firstName}
                className="block"
                immediate
                delay={0.15}
              />
              <SplitHeading
                text={site.lastName}
                className="block text-right"
                immediate
                delay={0.3}
              />
            </span>
          </h1>
          <motion.p
            {...heroFade(0.7)}
            className="mt-8 max-w-[34ch] text-[1.3rem] leading-[1.35] tracking-[-0.01em] text-fg-soft md:text-[1.45rem] lg:absolute lg:right-0 lg:top-[0.6vw] lg:mt-0 lg:max-w-[30ch] xl:max-w-[32ch]"
          >
            {site.intro}
          </motion.p>
          <motion.nav
            {...heroFade(0.9)}
            aria-label="On this page"
            className="hidden lg:absolute lg:bottom-[1.2vw] lg:left-0 lg:block"
          >
            <p className="eyebrow mb-3 text-mute">Index</p>
            <ol className="space-y-1 text-sm">
              {navItems.map((e) => (
                <li key={e.label}>
                  <Link to={e.to} className="group flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-mute">
                      {e.index}
                    </span>
                    <span className="link-draw">{e.label}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </motion.nav>
        </div>
        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 pb-8 md:mt-20">
          <motion.div
            {...heroFade(1)}
            className="order-2 col-span-12 flex flex-col justify-between gap-10 lg:order-none lg:col-span-4"
          >
            <div className="max-w-[36ch] text-sm leading-relaxed text-fg-soft">
              <p>
                <span className="eyebrow mr-2 text-fg">Pl. 1</span>
                {site.heroPhoto.note}
              </p>
            </div>
            <div className="flex flex-col gap-3 text-base">
              <Link
                to="/#work"
                className="group flex items-center justify-between border-b border-fg pb-2"
              >
                <span>See selected work</span>
                <ArrowIcon
                  dir="s"
                  className="transition-transform duration-500 group-hover:translate-y-1"
                />
              </Link>
              <Link
                to="/journal"
                className="group flex items-center justify-between border-b border-fg pb-2"
              >
                <span>Read the journal</span>
                <ArrowIcon
                  dir="e"
                  className="transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
          <motion.div {...heroFade(0.5)} className="col-span-12 lg:col-span-8">
            <div className="group overflow-hidden">
              <div className="transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.015]">
                <Figure
                  src={site.heroPhoto.src}
                  alt={site.heroPhoto.alt}
                  ratio="3 / 2"
                  showCaption={!1}
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                />
              </div>
            </div>
            <p className="eyebrow mt-3 flex justify-between gap-4 text-mute normal-case tracking-normal">
              <span>{site.heroPhoto.caption}</span>
            </p>
          </motion.div>
        </div>
        <motion.div
          {...heroFade(1.4)}
          className="flex items-center gap-3 pb-6 text-mute"
          aria-hidden
        >
          <span className="eyebrow">Scroll</span>
          <span className="relative h-px w-16 overflow-hidden bg-line">
            <motion.span
              className="absolute inset-y-0 left-0 w-1/2 bg-fg"
              animate={{
                x: [`-100%`, `200%`],
              }}
              transition={{
                duration: 2.4,
                repeat: 1 / 0,
                ease: `easeInOut`,
              }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
