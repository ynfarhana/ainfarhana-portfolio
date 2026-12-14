import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/portfolio.js';

export default function Contact() {
  const [copied, setCopied] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied('Email address copied to clipboard.');
    } catch {
      setCopied('Could not copy automatically. Please copy the address manually.');
    }
    window.setTimeout(() => setCopied(''), 3000);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="card contact-card">
          <div>
            <span className="contact-kicker">Contact</span>
            <h2 id="contact-title">Let’s work together</h2>
            <p>
              I’m looking for a Software Development or Data Analytics internship from February to August 2027.
              Feel free to reach out by email or connect with me on LinkedIn.
            </p>
          </div>

          <div className="contact-actions">
            <div className="contact-email-row">
              <a className="contact-link" href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" />
                <span className="cl-text">
                  <span className="cl-label">Email</span>
                  <span className="cl-value">{profile.email}</span>
                </span>
              </a>
              <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied.startsWith('Email') ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              </button>
            </div>
            <p className="copy-status" role="status" aria-live="polite">
              {copied}
            </p>
            <a className="contact-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin aria-hidden="true" />
              <span className="cl-text">
                <span className="cl-label">LinkedIn</span>
                <span className="cl-value">Ain Farhana</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a className="contact-link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" />
              <span className="cl-text">
                <span className="cl-label">GitHub</span>
                <span className="cl-value">github.com/ynfarhana</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
