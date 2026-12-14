import { Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { awards } from '../data/portfolio.js';

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeading kicker="Awards" title="Awards and achievements" id="achievements-title" />
        {awards.map((a) => (
          <Reveal as="article" key={a.title} className="card award">
            <span className="award-icon" aria-hidden="true">
              <Award />
            </span>
            <div>
              <h3>{a.title}</h3>
              <p className="org">{a.org}</p>
              <p>{a.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
