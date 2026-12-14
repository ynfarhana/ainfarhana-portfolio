import { ArrowDown, Download, Github, Linkedin, Sparkles, CircleCheck } from 'lucide-react';
import Button from '../components/Button.jsx';
import { profile } from '../data/portfolio.js';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            {profile.eyebrow}
          </span>
          <h1 id="hero-title">
            Building thoughtful digital solutions through <span className="accent">software and data.</span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-availability">
            <CircleCheck aria-hidden="true" />
            {profile.availability}
          </p>

          <div className="hero-actions">
            <Button href="#projects" icon={ArrowDown}>
              Explore My Projects
            </Button>
            <Button href={profile.resumeUrl} variant="secondary" icon={Download} download={profile.resumeFileName}>
              Download Resume
            </Button>
          </div>

          <div className="hero-social">
            <Button href={profile.links.github} variant="ghost" icon={Github} external>
              GitHub
            </Button>
            <Button href={profile.links.linkedin} variant="ghost" icon={Linkedin} external>
              LinkedIn
            </Button>
          </div>
        </div>

        <div className="hero-art">
          <div className="ring" aria-hidden="true" />
          <div className="bar" aria-hidden="true" />
          <div className="bar b2" aria-hidden="true" />
          <div className="dot d1" aria-hidden="true" />
          <div className="dot d2" aria-hidden="true" />
          <div className="tile photo">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name} at Universiti Sains Malaysia`}
              width="380"
              height="532"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
