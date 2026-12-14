import { Store, UtensilsCrossed } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import TimelineItem from '../components/TimelineItem.jsx';
import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/portfolio.js';

const icons = [UtensilsCrossed, Store];

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading kicker="Experience" title="Work experience" id="experience-title" />
        <Reveal as="ul" className="two-col" style={{ listStyle: 'none' }}>
          {experience.map((e, i) => (
            <li key={e.role} style={{ display: 'flex' }}>
              <TimelineItem icon={icons[i] || Store} {...e} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
