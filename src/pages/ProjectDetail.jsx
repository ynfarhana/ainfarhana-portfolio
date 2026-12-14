import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, ImageIcon } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import StatusBadge from '../components/StatusBadge.jsx';
import Button from '../components/Button.jsx';
import NotFound from './NotFound.jsx';

function Gallery({ project }) {
  if (!project.images?.length) {
    return (
      <div className="gallery-empty">
        <ImageIcon aria-hidden="true" />
        <p>Screenshots for this project will be added soon.</p>
      </div>
    );
  }
  return (
    <ul className="gallery">
      {project.images.map((img) => (
        <li key={img.src}>
          <figure className="card">
            <a href={img.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${img.alt} (opens in a new tab)`}>
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
            </a>
            {img.caption && <figcaption>{img.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    if (project) document.title = `${project.title}: ${project.subtitle} | Nurul Ain Farhana`;
  }, [project]);

  if (!project) return <NotFound />;

  const prev = projects[index - 1];
  const next = projects[index + 1];
  const { github, demo } = project.links || {};

  return (
    <article className="container detail" aria-labelledby="project-title">
      <Link to="/#projects" className="back-link">
        <ArrowLeft aria-hidden="true" /> All projects
      </Link>

      <header className="detail-header">
        <div className="project-meta">
          <StatusBadge status={project.status} />
          <span className="project-dates">{project.dates}</span>
          <span className="context">{project.context}</span>
        </div>
        <h1 id="project-title">{project.title}</h1>
        <p className="project-sub">{project.subtitle}</p>
        {(github || demo) && (
          <div className="detail-links">
            {github && (
              <Button href={github} variant="secondary" icon={Github} external>
                View source on GitHub
              </Button>
            )}
            {demo && (
              <Button href={demo} icon={ExternalLink} external>
                View live demo
              </Button>
            )}
          </div>
        )}
      </header>

      <div className="detail-grid">
        <div className="detail-main">
          <section aria-labelledby="overview">
            <h2 id="overview">Overview</h2>
            <p>{project.overview}</p>
          </section>

          <section aria-labelledby="purpose">
            <h2 id="purpose">Problem / purpose</h2>
            <p>{project.purpose}</p>
          </section>

          {project.caseStudy && (
            <section aria-labelledby="case-study">
              <h2 id="case-study">How it works</h2>
              <ol className="case-steps">
                {project.caseStudy.map((s) => (
                  <li key={s.heading} className="card">
                    <h3>{s.heading}</h3>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section aria-labelledby="contribution">
            <h2 id="contribution">My contribution</h2>
            <ul className="bullets">
              {project.contribution.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          {project.keyWork && (
            <section aria-labelledby="key-work">
              <h2 id="key-work">Key work</h2>
              <ul className="bullets">
                {project.keyWork.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              {project.explored && (
                <>
                  <h3 style={{ marginTop: '1.5rem' }}>Concepts explored</h3>
                  <ul className="bullets">
                    {project.explored.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                  <p className="note">
                    These database concepts were studied and explored as part of the project, alongside the
                    implemented schema and transaction work listed above.
                  </p>
                </>
              )}
            </section>
          )}

          <section aria-labelledby="evidence">
            <h2 id="evidence">Screenshots</h2>
            <Gallery project={project} />
          </section>
        </div>

        <aside className="detail-aside" aria-label="Project facts">
          <div className="card aside-card">
            <h2>At a glance</h2>
            <dl className="facts">
              <div>
                <dt>Timeline</dt>
                <dd>{project.dates}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{project.context}</dd>
              </div>
            </dl>
          </div>
          <div className="card aside-card">
            <h2>Technologies</h2>
            <ul className="chips">
              {project.tech.map((t) => (
                <li key={t} className="chip chip-blue">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <nav className="project-pager" aria-label="More projects">
        {prev && (
          <Link to={`/projects/${prev.slug}`} className="pager-link">
            <span>Previous project</span>
            <strong>{prev.title}</strong>
          </Link>
        )}
        {next && (
          <Link to={`/projects/${next.slug}`} className="pager-link next">
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
