import "./App.css";
import "./Theme.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="portfolio">
      <Navbar />

      <main>
        <Hero />

        <About />

        <Projects />

        <Experience />

        <Education />

        <Skills />

        <Contact />
      </main>
    </div>
  );
}

export default App;