import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Notes } from "@/components/Notes";
import { Projects } from "@/components/Projects";
import { SkillsCertifications } from "@/components/SkillsCertifications";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Notes />
        <Experience />
        <Leadership />
        <SkillsCertifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
