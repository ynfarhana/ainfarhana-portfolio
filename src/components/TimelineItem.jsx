export default function TimelineItem({ icon: Icon, role, org, dates, points }) {
  return (
    <article className="card timeline-item">
      <div className="timeline-icon" aria-hidden="true">
        <Icon />
      </div>
      <div>
        <div className="timeline-head">
          <h3>{role}</h3>
          <span className="timeline-dates">{dates}</span>
        </div>
        <p className="timeline-org">{org}</p>
        <ul className="bullets">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
