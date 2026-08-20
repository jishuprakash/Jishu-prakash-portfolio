import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Proficiency from '../components/Proficiency';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      {/* ---- Light zone: intro & personal ---- */}
      <Hero />
      <About />
      <Skills />
      <Proficiency />

      {/* ---- Dark zone: proof of work ---- */}
      <Experience />
      <Projects />
      <Education />
      <Certifications />

      {/* ---- Light zone: closing ---- */}
      <Contact />
    </>
  );
}
