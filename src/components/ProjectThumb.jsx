import { Briefcase, Database, Globe, Car, ShoppingBag } from 'lucide-react';

const icons = {
  asibily: Briefcase,
  'ecommerce-db': Database,
  barethrift: ShoppingBag,
  'nextgen-it': Globe,
  rentify: Car,
};

// Shows the project's first real screenshot if one exists; otherwise a neutral,
// decorative pattern (not presented as a screenshot).
export default function ProjectThumb({ project, eager = false }) {
  const first = project.images?.[0];
  const Icon = icons[project.slug] || Briefcase;

  return (
    <div className="project-thumb">
      {first ? (
        <img
          src={first.src}
          alt={first.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width="1280"
          height="720"
        />
      ) : (
        <div className="thumb-placeholder" aria-hidden="true">
          <span className="tp-mark">
            <Icon />
          </span>
        </div>
      )}
    </div>
  );
}
