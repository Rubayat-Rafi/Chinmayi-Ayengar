import Reveal from "./Reveal";

/**
 * The shared section header: small tracked label, oversized serif title, and
 * an optional lead paragraph.
 */
export default function SectionHeading({
  label,
  title,
  lead,
  align = "left",
  className = "",
}) {
  const centered = align === "center";

  return (
    <header
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {label && (
        <Reveal>
          <p className="eyebrow text-flame flex items-center gap-3">
            {!centered && <span className="bg-flame/60 h-px w-8" />}
            {label}
          </p>
        </Reveal>
      )}

      <Reveal delay={80}>
        <h2 className="font-display mt-5 text-4xl leading-[1.05] font-normal sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>

      {lead && (
        <Reveal delay={160}>
          <p className="text-mute mt-6 text-base leading-relaxed sm:text-lg">
            {lead}
          </p>
        </Reveal>
      )}
    </header>
  );
}
