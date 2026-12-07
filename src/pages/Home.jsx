import { useMeta } from "../lib/useMeta";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Work } from "../sections/Work";
import { JournalPreview } from "../sections/JournalPreview";
import { Now } from "../sections/Now";

function Home() {
  return (
    useMeta(),
    (
      <>
        <Hero />
        <About />
        <Work />
        <JournalPreview />
        <Now />
      </>
    )
  );
}

export default Home;
