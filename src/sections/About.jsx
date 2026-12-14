import { GraduationCap, School } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { about } from '../data/portfolio.js';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading kicker="About" title="About me" id="about-title" />
        <div className="about-grid">
          <Reveal className="about-text">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="interests">
              <h3>Career interests</h3>
              <ul className="chips">
                {about.interests.map((i) => (
                  <li key={i} className="chip chip-blue">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="edu-col">
            <h3>Education</h3>
            <ul className="edu-list">
              {about.education.map((e, idx) => {
                const Icon = idx === 0 ? GraduationCap : School;
                return (
                  <li key={e.school} className="card edu-card">
                    <span className="edu-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div>
                      <h4>
                        {e.school}
                        {e.place ? `, ${e.place}` : ''}
                      </h4>
                      <p className="qual">{e.qualification}</p>
                      <p className="meta">
                        {e.dates}
                        {e.detail && (
                          <>
                            {' · '}
                            <strong>{e.detail}</strong>
                          </>
                        )}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
