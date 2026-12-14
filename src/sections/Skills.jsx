import SectionHeading from '../components/SectionHeading.jsx';
import SkillGroup from '../components/SkillGroup.jsx';
import Reveal from '../components/Reveal.jsx';
import { skillGroups } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading kicker="Skills" title="Tools and technologies" id="skills-title">
          Languages, frameworks and tools I have used in my coursework and projects.
        </SectionHeading>
        <Reveal className="skills-grid">
          {skillGroups.map((g) => (
            <SkillGroup key={g.title} {...g} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
