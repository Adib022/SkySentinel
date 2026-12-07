import { motion } from "framer-motion";
import { EASE } from "../lib/utils";

export function SplitHeading({
  text: e,
  className: t,
  delay: n = 0,
  as: Tag = `span`,
  immediate: a = !1,
}) {
  let o = e.split(` `),
    s = a
      ? {
          animate: `show`,
        }
      : {
          whileInView: `show`,
          viewport: {
            once: !0,
            margin: `0px 0px -10% 0px`,
          },
        };
  return (
    <Tag className={t} aria-label={e}>
      <motion.span initial="hide" {...s} aria-hidden className="inline">
        {o.map((e, t) => (
          <span
            className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
            key={t}
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hide: {
                  y: `105%`,
                },
                show: {
                  y: `0%`,
                  transition: {
                    duration: 1.1,
                    ease: EASE,
                    delay: n + t * 0.06,
                  },
                },
              }}
            >
              {e}
              {t < o.length - 1 ? `\xA0` : ``}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
