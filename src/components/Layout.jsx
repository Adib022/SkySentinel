import { useLocation, useOutlet } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useHashScroll } from "../lib/useHashScroll";
import { Header } from "./Header";
import { Footer } from "./Footer";

export const easeLayout = [0.16, 1, 0.3, 1];

export function FrozenOutlet() {
  let e = useOutlet(),
    [t] = useState(e);
  return t;
}

export function Layout() {
  let e = useLocation();
  return (
    useHashScroll(),
    (
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            let t = document.getElementById(`main`);
            (t?.focus(), t?.scrollIntoView());
          }}
          className="eyebrow fixed left-4 top-4 z-[60] -translate-y-20 bg-fg px-3 py-2 text-ground transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <AnimatePresence
          mode="wait"
          onExitComplete={() =>
            !e.hash &&
            window.scrollTo({
              top: 0,
              behavior: `instant`,
            })
          }
        >
          <motion.main
            id="main"
            tabIndex={-1}
            className="outline-none"
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: easeLayout,
              },
            }}
            exit={{
              opacity: 0,
              y: -8,
              transition: {
                duration: 0.4,
                ease: easeLayout,
              },
            }}
            key={e.pathname}
          >
            <FrozenOutlet />
          </motion.main>
        </AnimatePresence>
        <Footer />
      </MotionConfig>
    )
  );
}
