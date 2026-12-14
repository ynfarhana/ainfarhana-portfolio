import { ClipboardList, Mic2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import TimelineItem from '../components/TimelineItem.jsx';
import Reveal from '../components/Reveal.jsx';
import { leadership } from '../data/portfolio.js';

const icons = [ClipboardList, Mic2];

export default function Leadership() {
  return (
    <section id="leadership" className="section" aria-labelledby="leadership-title">
      <div className="container">
        <SectionHeading kicker="Leadership" title="Leadership and activities" id="leadership-title">
          Organising roles in Karnival Keusahawanan &amp; Kerjaya Pulau Pinang (3KPP26).
        </SectionHeading>
        <Reveal as="ul" className="timeline">
          {leadership.map((l, i) => (
            <li key={l.role}>
              <TimelineItem icon={icons[i] || ClipboardList} {...l} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
