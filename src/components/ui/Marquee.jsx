/**
 * Infinite horizontal ticker. The item list is rendered twice so the loop is
 * seamless — the keyframes translate exactly -50%.
 */
export default function Marquee({
  items,
  reverse = false,
  separator = "✦",
  className = "",
}) {
  const track = [...items, ...items];

  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {track.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="flex shrink-0 items-center gap-6 px-6"
          >
            <span className="font-display text-2xl whitespace-nowrap italic sm:text-3xl">
              {item}
            </span>
            <span className="text-flame text-sm">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
