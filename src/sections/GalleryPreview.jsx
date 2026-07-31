import { useState } from "react";
import { gallery } from "../lib/media";
import SectionHeading from "../components/ui/SectionHeading";
import GalleryTile from "../components/ui/GalleryTile";
import Lightbox from "../components/ui/Lightbox";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";

const PREVIEW_COUNT = 8;

export default function GalleryPreview() {
  const [openIndex, setOpenIndex] = useState(null);
  const items = gallery.slice(0, PREVIEW_COUNT);

  return (
    <section className="bg-ink-soft/50 border-cream/8 border-y py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            label="Portfolio"
            title={
              <>
                Selected
                <span className="text-outline italic"> work</span>
              </>
            }
            lead="Reels, fit checks and campaign stills — a slice of what lands on the grid."
          />

          <Reveal delay={200}>
            <Button to="/portfolio" variant="ghost">
              View all
              <Icon
                name="arrow"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 80}>
              <GalleryTile item={item} index={i} onOpen={setOpenIndex} />
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  );
}
