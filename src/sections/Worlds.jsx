import { worlds } from "../data/site";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";

/**
 * The Instagram highlight reels, reframed as the "worlds" the feed lives in —
 * the fastest way for a brand to read the range of the page.
 */
export default function Worlds() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label="The worlds"
          title={
            <>
              Six corners of
              <span className="text-outline italic"> the feed</span>
            </>
          }
          lead="Every highlight is its own little universe. Together they're the reason people stay subscribed."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {worlds.map((world, i) => (
            <Reveal key={world.title} delay={(i % 3) * 100}>
              <article
                className={`group border-cream/8 hover:border-cream/20 relative h-full overflow-hidden rounded-3xl border bg-gradient-to-br ${world.tint} p-7 transition-colors duration-500`}
              >
                <div className="bg-ink/40 absolute inset-0 -z-10" />

                <span className="font-display text-cream/12 group-hover:text-cream/20 absolute top-4 right-6 text-6xl transition-colors duration-500">
                  0{i + 1}
                </span>

                <h3 className="font-display mt-16 text-3xl">{world.title}</h3>
                <p className="text-mute mt-3 text-sm leading-relaxed">
                  {world.caption}
                </p>

                <span className="bg-flame mt-6 block h-px w-10 transition-all duration-500 group-hover:w-20" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
