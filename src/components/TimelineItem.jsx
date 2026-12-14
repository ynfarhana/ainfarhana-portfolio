export default function TimelineItem({ icon: Icon, role, org, dates, points, image }) {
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
        {image && (
          <figure className="timeline-photo">
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width="1280" height="720" />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        )}
      </div>
    </article>
  );
}
