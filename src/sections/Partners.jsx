import { Link } from "react-router";
import { partners } from "../data/site";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";

/**
 * Brand wall. Reads as intentional even with a single partner — the last tile
 * is always the open invitation.
 */
export default function Partners() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-mute text-center">
            Trusted by brands like
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {partners.map((partner, i) => (
            <Reveal key={partner.name} delay={i * 90}>
              <a
                href={partner.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group border-cream/8 hover:border-cream/25 hover:bg-ink-card flex h-32 flex-col items-center justify-center gap-2 rounded-2xl border transition-all duration-400"
              >
                <span className="font-display group-hover:text-blush text-2xl transition-colors duration-400">
                  {partner.name}
                </span>
                <span className="eyebrow text-mute text-[0.55rem]">
                  {partner.note}
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal delay={partners.length * 90}>
            <Link
              to="/collab"
              className="group border-flame/25 hover:border-flame hover:bg-flame/5 flex h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed transition-all duration-400"
            >
              <Icon
                name="sparkle"
                size={20}
                className="text-flame transition-transform duration-500 group-hover:rotate-90"
              />
              <span className="text-sm">Your brand here</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
