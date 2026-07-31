import { placeholderHue } from "../../lib/media";
import Icon from "./Icon";

const ratioClass = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4.6]",
  square: "aspect-square",
};

/**
 * A single gallery frame. Renders the real photo when one exists, and a
 * composed gradient placeholder when the gallery folder is still empty.
 */
export default function GalleryTile({ item, index = 0, onOpen }) {
  const hue = placeholderHue(index);

  return (
    <button
      type="button"
      onClick={() => onOpen?.(index)}
      className={`group border-cream/8 bg-ink-card relative w-full overflow-hidden rounded-2xl border ${ratioClass[item.ratio] ?? ratioClass.portrait}`}
      aria-label={`Open ${item.caption}`}
    >
      {item.src ? (
        <img
          src={item.src}
          alt={item.caption}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
      ) : (
        <div
          className="grain absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          style={{
            background: `radial-gradient(120% 90% at 25% 15%, hsl(${hue} 70% 62% / 0.42), transparent 60%),
                         radial-gradient(120% 110% at 85% 95%, hsl(${(hue + 48) % 360} 80% 58% / 0.32), transparent 62%),
                         linear-gradient(160deg, #17131e, #0b0910)`,
          }}
        >
          <span className="font-display text-cream/10 absolute inset-0 flex items-center justify-center text-6xl italic select-none">
            CA
          </span>
        </div>
      )}

      {/* Bottom scrim + caption */}
      <div className="from-ink via-ink/45 pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-4 pt-16 text-left">
        <p className="text-cream translate-y-1 text-sm font-medium opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {item.caption}
        </p>
        <p className="eyebrow text-blush/80 mt-1 translate-y-1 opacity-0 transition-all duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
          {item.category}
        </p>
      </div>

      <span className="glass text-cream absolute top-3 right-3 flex h-9 w-9 scale-90 items-center justify-center rounded-full opacity-0 transition-all duration-400 group-hover:scale-100 group-hover:opacity-100">
        <Icon name="arrowUpRight" size={16} />
      </span>

      <span className="ring-flame/0 group-hover:ring-flame/40 pointer-events-none absolute inset-0 rounded-2xl ring-1 transition-all duration-500 ring-inset" />
    </button>
  );
}
