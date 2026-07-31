import { useCallback, useEffect } from "react";
import { placeholderHue } from "../../lib/media";
import Icon from "./Icon";

/**
 * Full-screen viewer for gallery items. Closes on Escape or backdrop click,
 * steps with the arrow keys, and locks body scroll while open.
 */
export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const open = index !== null && index >= 0;
  const item = open ? items[index] : null;

  const step = useCallback(
    (delta) => {
      if (!open) return;
      onIndexChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndexChange, open],
  );

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose, step]);

  if (!open || !item) return null;

  const hue = placeholderHue(index);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
      className="bg-ink/92 fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-xl sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="glass text-cream hover:text-flame absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full transition-colors"
      >
        <Icon name="close" size={18} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          step(-1);
        }}
        aria-label="Previous"
        className="glass text-cream hover:text-flame absolute left-3 flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:left-6"
      >
        <Icon name="chevronLeft" size={18} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          step(1);
        }}
        aria-label="Next"
        className="glass text-cream hover:text-flame absolute right-3 flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:right-6"
      >
        <Icon name="chevronRight" size={18} />
      </button>

      <figure
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full w-full max-w-4xl flex-col items-center gap-5"
      >
        {item.src ? (
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
          />
        ) : (
          <div
            className="grain aspect-[4/5] max-h-[76vh] w-full max-w-md rounded-2xl"
            style={{
              background: `radial-gradient(120% 90% at 25% 15%, hsl(${hue} 70% 62% / 0.42), transparent 60%),
                           radial-gradient(120% 110% at 85% 95%, hsl(${(hue + 48) % 360} 80% 58% / 0.32), transparent 62%),
                           linear-gradient(160deg, #17131e, #0b0910)`,
            }}
          >
            <span className="font-display text-cream/12 flex h-full items-center justify-center text-7xl italic">
              CA
            </span>
          </div>
        )}

        <figcaption className="text-center">
          <p className="font-display text-2xl">{item.caption}</p>
          <p className="eyebrow text-mute mt-2">
            {item.category} · {index + 1} / {items.length}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
