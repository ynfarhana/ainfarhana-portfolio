import { Award, Medal } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { awards } from '../data/portfolio.js';

const icons = { award: Award, medal: Medal };

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeading kicker="Awards" title="Awards and achievements" id="achievements-title" />
        <div className="award-list">
          {awards.map((a) => {
            const Icon = icons[a.icon] || Award;
            return (
              <Reveal as="article" key={a.title + a.org} className={`card award${a.points ? ' award-detailed' : ''}`}>
                <span className="award-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3>{a.title}</h3>
                  <p className="org">{a.org}</p>
                  <p>{a.detail}</p>
                  {a.points && (
                    <ul className="bullets">
                      {a.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                  {a.image && (
                    <figure className="timeline-photo">
                      <img src={a.image.src} alt={a.image.alt} loading="lazy" decoding="async" width="720" height="576" />
                      {a.image.caption && <figcaption>{a.image.caption}</figcaption>}
                    </figure>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
