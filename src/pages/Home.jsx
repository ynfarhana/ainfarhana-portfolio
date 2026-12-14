import { useEffect } from 'react';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Skills from '../sections/Skills.jsx';
import Projects from '../sections/Projects.jsx';
import Experience from '../sections/Experience.jsx';
import Leadership from '../sections/Leadership.jsx';
import Achievements from '../sections/Achievements.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'Nurul Ain Farhana | Software Engineering Portfolio';
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Leadership />
      <Achievements />
      <Contact />
    </>
  );
}
