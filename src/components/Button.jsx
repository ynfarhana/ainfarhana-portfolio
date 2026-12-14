// Renders a link styled as a button. External links open in a new tab safely.
export default function Button({ href, variant = 'primary', external = false, icon: Icon, children, ...rest }) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={`btn btn-${variant}`} {...externalProps} {...rest}>
      {Icon && <Icon aria-hidden="true" />}
      <span>{children}</span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
