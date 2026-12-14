import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import ProjectThumb from './ProjectThumb.jsx';

export default function ProjectCard({ project }) {
  const { slug, title, subtitle, dates, status, summary, tech, featured } = project;

  return (
    <article className={`card project-card ${featured ? 'featured' : ''}`}>
      <ProjectThumb project={project} />
      <div className="project-body">
        {featured && <span className="featured-label">Featured project</span>}
        <div className="project-meta" style={featured ? { marginTop: '0.5rem' } : undefined}>
          <span className="project-dates">{dates}</span>
          <StatusBadge status={status} />
        </div>
        <h3>
          <Link to={`/projects/${slug}`}>{title}</Link>
        </h3>
        <p className="project-sub">{subtitle}</p>
        <p className="project-summary">{summary}</p>
        <ul className="chips" aria-label="Technologies">
          {tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <span className="project-more" aria-hidden="true">
          View case study <ArrowRight />
        </span>
      </div>
    </article>
  );
}
