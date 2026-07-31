/**
 * Soft colour blooms behind the content. Purely decorative — sits below
 * everything and never intercepts pointer events.
 */
export default function Glow({ className = "", color = "var(--color-flame)", size = 520 }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 rounded-full blur-[120px] ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, color-mix(in srgb, ${color} 55%, transparent), transparent 70%)`,
      }}
    />
  );
}
