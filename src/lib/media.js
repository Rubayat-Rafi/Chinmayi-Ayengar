/**
 * Image loading.
 *
 * Drop real photos into `src/assets/gallery/` and they show up automatically —
 * no imports to write. Filenames drive the caption and category:
 *
 *     01-fashion-mumbai-rooftop.jpg  ->  "Mumbai rooftop"  (category: Fashion)
 *     beauty-grwm.webp               ->  "Grwm"            (category: Beauty)
 *
 * The leading number is optional and only controls ordering. If the folder is
 * empty the site falls back to styled placeholder tiles so the layout still
 * reads as finished.
 */

import { categories } from "../data/site";

const KNOWN_CATEGORIES = categories.filter((c) => c !== "All");

const galleryModules = import.meta.glob(
  "../assets/gallery/*.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);

/** Optional hero portrait at `src/assets/portrait.(jpg|png|webp|avif)`. */
const portraitModules = import.meta.glob(
  "../assets/portrait.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);

/**
 * Served straight from `public/`, so it needs no import — swapping the file
 * swaps the hero. A portrait in `src/assets/` wins if one is added, since
 * those get hashed and compressed by the build.
 */
const PUBLIC_PORTRAIT = "/hero-image.jpg";

export const portrait = Object.values(portraitModules)[0] ?? PUBLIC_PORTRAIT;

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function parseFilename(path) {
  const base = path.split("/").pop().replace(/\.[^.]+$/, "");
  const parts = base.split("-").filter(Boolean);

  if (parts.length && /^\d+$/.test(parts[0])) parts.shift();

  const match = KNOWN_CATEGORIES.find(
    (c) => c.toLowerCase() === parts[0]?.toLowerCase(),
  );
  const category = match ?? "Lifestyle";
  if (match) parts.shift();

  const caption = parts.length ? titleCase(parts.join(" ")) : "Untitled";
  return { caption, category };
}

/** Placeholder tiles, used only while the gallery folder is empty. */
const PLACEHOLDERS = [
  { caption: "Rooftop, Mumbai", category: "Fashion", ratio: "portrait" },
  { caption: "Get ready with me", category: "Beauty", ratio: "tall" },
  { caption: "Sea to Sky", category: "Travel", ratio: "square" },
  { caption: "Fit check", category: "Fashion", ratio: "tall" },
  { caption: "Golden hour", category: "Lifestyle", ratio: "portrait" },
  { caption: "Morning run", category: "Fitness", ratio: "square" },
  { caption: "Lip combo of the week", category: "Beauty", ratio: "portrait" },
  { caption: "Squamish, BC", category: "Travel", ratio: "tall" },
  { caption: "Studio day", category: "Fashion", ratio: "square" },
  { caption: "Coffee run", category: "Lifestyle", ratio: "portrait" },
  { caption: "Post-hike", category: "Fitness", ratio: "tall" },
  { caption: "Night out", category: "Fashion", ratio: "portrait" },
];

const RATIOS = ["portrait", "tall", "square"];

function buildFromFiles() {
  return Object.entries(galleryModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src], i) => {
      const { caption, category } = parseFilename(path);
      return {
        id: path,
        src,
        caption,
        category,
        ratio: RATIOS[i % RATIOS.length],
        isPlaceholder: false,
      };
    });
}

function buildPlaceholders() {
  return PLACEHOLDERS.map((item, i) => ({
    id: `placeholder-${i}`,
    src: null,
    ...item,
    isPlaceholder: true,
  }));
}

const fromFiles = buildFromFiles();

/** Every gallery item, real photos if present, placeholders otherwise. */
export const gallery = fromFiles.length ? fromFiles : buildPlaceholders();

export const hasRealPhotos = fromFiles.length > 0;

/**
 * Deterministic hue per tile so placeholder gradients look composed rather
 * than random, and stay stable across re-renders.
 */
export function placeholderHue(index) {
  return (index * 47 + 330) % 360;
}
