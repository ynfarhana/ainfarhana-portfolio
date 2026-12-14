import Reveal from './Reveal.jsx';

export default function SectionHeading({ kicker, title, id, children }) {
  return (
    <Reveal className="section-heading">
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}
