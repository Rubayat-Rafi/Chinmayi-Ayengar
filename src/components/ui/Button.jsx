import { Link } from "react-router";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "bg-flame text-cream shadow-[0_10px_40px_-12px_var(--color-flame)] hover:-translate-y-0.5 hover:bg-[#ff5a80]",
  ghost:
    "border border-cream/15 text-cream hover:border-cream/40 hover:bg-cream/5 hover:-translate-y-0.5",
  quiet: "text-mute hover:text-cream",
};

/**
 * One button that renders as a react-router `Link`, an `<a>` or a `<button>`
 * depending on which props it gets.
 */
export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
