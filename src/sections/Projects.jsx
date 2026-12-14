import SectionHeading from '../components/SectionHeading.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { projects } from '../data/portfolio.js';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading kicker="Projects" title="Selected projects" id="projects-title">
          An ongoing marketplace project and four completed academic projects in web development and databases.
          Select a project to read the full case study.
        </SectionHeading>
        <ul className="projects-list">
          {projects.map((p) => (
            <Reveal as="li" key={p.slug} className={p.featured ? 'featured' : ''}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
