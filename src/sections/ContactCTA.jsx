import { profile, socials } from "../data/site";
import Button from "../components/ui/Button";
import Glow from "../components/ui/Glow";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";

export default function ContactCTA() {
  const collab = socials.find((s) => !s.primary) ?? socials[0];

  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <Glow className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size={640} />

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-flame">Let's make something</p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="font-display mt-6 text-[clamp(2.6rem,8vw,5.5rem)] leading-[0.95]">
            Got a brand that
            <span className="text-outline block italic">needs attention?</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-mute mx-auto mt-8 max-w-xl text-base leading-relaxed sm:text-lg">
            Send the brief — product, timeline, budget range. You'll hear back
            within a day with two concepts and a rate.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <Button to="/collab">
              Start a collab
              <Icon
                name="arrow"
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Button href={collab.href} variant="ghost">
              <Icon name="instagram" size={17} />
              DM {collab.handle}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <a
            href={`mailto:${profile.email}`}
            className="text-mute hover:text-cream mt-10 inline-block text-sm transition-colors"
          >
            or email {profile.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
