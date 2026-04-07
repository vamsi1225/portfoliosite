import HeroIntro from "./components/blocks/HeroIntro";
import WorkExperience from "./components/blocks/WorkExperience";
import Projects from "./components/blocks/Projects";
import Skills from "./components/blocks/Skills";
import Certifications from "./components/blocks/Certifications";

export default function Home() {
  return (
    <div>
      <HeroIntro />
      <WorkExperience />
      <Projects />
      <Certifications />
      <Skills />
    </div>
  );
}