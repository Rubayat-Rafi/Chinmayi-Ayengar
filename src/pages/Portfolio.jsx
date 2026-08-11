import { useMemo, useState } from "react";
import { categories, profile } from "../data/site";
import { gallery, hasRealPhotos } from "../lib/media";
import usePageMeta from "../lib/usePageMeta";
import GalleryTile from "../components/ui/GalleryTile";
import Lightbox from "../components/ui/Lightbox";
import Reveal from "../components/ui/Reveal";
import Glow from "../components/ui/Glow";
import ContactCTA from "../sections/ContactCTA";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  usePageMeta({
    title: `Portfolio — ${profile.name}`,
    description:
      "Fashion, beauty, travel and lifestyle content by Chinmayi Ayengar. Browse the full portfolio.",
  });

  const items = useMemo(
    () =>
      filter === "All"
        ? gallery
        : gallery.filter((item) => item.category === filter),
    [filter],
  );

  // Only offer filters that actually match something — except categories
  // we're actively shooting for and want visible ahead of the first upload.
  const ALWAYS_VISIBLE = new Set(["All", "Swimwear"]);
  const available = useMemo(
    () =>
      categories.filter(
        (c) =>
          ALWAYS_VISIBLE.has(c) || gallery.some((item) => item.category === c),
      ),
    [],
  );

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48">
        <Glow className="-top-32 right-0" color="var(--color-blush)" size={560} />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="eyebrow text-flame">Portfolio</p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="font-display mt-6 text-[clamp(3rem,10vw,7rem)] leading-[0.9]">
              The
              <span className="text-outline italic"> grid</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="text-mute mt-7 max-w-xl text-base leading-relaxed sm:text-lg">
              Everything from campaign stills to the reels that made people
              actually buy the thing. Click any frame to open it.
            </p>
          </Reveal>

          {/* {!hasRealPhotos && (
            <Reveal delay={240}>
              <p className="border-cream/10 text-mute mt-8 inline-block rounded-full border border-dashed px-5 py-2.5 text-xs">
                Placeholder tiles — drop images into{" "}
                <code className="text-blush">src/assets/gallery/</code> and they
                appear here automatically.
              </p>
            </Reveal>
          )} */}

          <Reveal delay={300}>
            <div className="mt-12 flex flex-wrap gap-2.5">
              {available.map((category) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setFilter(category);
                      setOpenIndex(null);
                    }}
                    aria-pressed={active}
                    className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                      active
                        ? "border-flame bg-flame text-cream"
                        : "border-cream/12 text-mute hover:border-cream/35 hover:text-cream"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 70}>
                <GalleryTile item={item} index={i} onOpen={setOpenIndex} />
              </Reveal>
            ))}
          </div>

          {items.length === 0 && (
            <p className="text-mute py-24 text-center">
              Nothing in {filter} yet — check back soon.
            </p>
          )}
        </div>
      </section>

      <Lightbox
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />

      <ContactCTA />
    </>
  );
}
