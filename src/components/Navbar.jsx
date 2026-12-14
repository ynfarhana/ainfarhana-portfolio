import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/portfolio.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome || !('IntersectionObserver' in window)) {
      setActive('');
      return;
    }
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  // Close the mobile menu with Escape and return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="container" aria-label="Main">
        <Link to="/" className="brand" onClick={close} aria-label={`${profile.name}, home`}>
          <span className="monogram" aria-hidden="true">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <ul id="primary-nav" className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={`/#${item.id}`}
                className={active === item.id ? 'active' : ''}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={close}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="nav-cta">
            <a href={profile.resumeUrl} download={profile.resumeFileName} onClick={close}>
              <FileText aria-hidden="true" />
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
