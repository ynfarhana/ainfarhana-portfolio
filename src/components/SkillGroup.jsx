import { Code2, Database, Layers, LayoutTemplate, Users, Wrench } from 'lucide-react';

const icons = { code: Code2, layout: LayoutTemplate, database: Database, wrench: Wrench, layers: Layers, users: Users };

export default function SkillGroup({ title, icon, items }) {
  const Icon = icons[icon] || Code2;
  return (
    <article className="card skill-group">
      <header>
        <Icon aria-hidden="true" />
        <h3>{title}</h3>
      </header>
      <ul className="chips">
        {items.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
