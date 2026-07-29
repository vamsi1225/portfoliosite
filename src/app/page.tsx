import StatusBar from "./components/StatusBar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <StatusBar />
      <Hero />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </div>
  );
}
