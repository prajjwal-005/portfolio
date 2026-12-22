import { SkipLink } from "@/components/layout/SkipLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Projects } from "@/components/sections/Projects";
import { Experience, OpenSource, ProblemSolving, Skills } from "@/components/sections/Background";
import { Bento } from "@/components/sections/Bento";
import { Contact } from "@/components/sections/Contact";
import { Mascot } from "@/components/mascot/Mascot";

// The whole page, top to bottom: a summary-first bento grid, then the write-ups.
export default function Home() {
  return (
    <div id="top">
      <SkipLink />
      <Header />
      <main id="main">
        <Bento />
        <Projects />
        <OpenSource />
        <ProblemSolving />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      {/* Hidden below the screen's corner; pops up for "hire" when no other mascot is visible. */}
      <Mascot variant="peek" />
    </div>
  );
}
