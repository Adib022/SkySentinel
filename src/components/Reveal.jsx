import { motion } from "framer-motion";
import { EASE } from "../lib/utils";

export function Reveal({
  delay: e = 0,
  y: t = 24,
  as: n = `div`,
  children: r,
  ...a
}) {
  let Tag = motion[n];
  return (
    <Tag
      initial={{
        opacity: 0,
        y: t,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: !0,
        margin: `0px 0px -10% 0px`,
      }}
      transition={{
        duration: 1,
        ease: EASE,
        delay: e,
      }}
      {...a}
    >
      {r}
    </Tag>
  );
}
