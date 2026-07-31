import { about, profile } from "../data/site";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import Glow from "../components/ui/Glow";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <Glow className="top-20 -left-64" color="var(--color-blush)" size={520} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading label="About" title={about.heading} />

            <Reveal delay={120}>
              <dl className="border-cream/8 mt-12 grid grid-cols-2 gap-y-8 border-t pt-10">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="eyebrow text-mute text-[0.6rem]">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-sm">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:pt-6">
            {about.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 120}>
                <p
                  className={`leading-relaxed ${
                    i === 0
                      ? "text-cream text-lg sm:text-xl"
                      : "text-mute mt-6 text-base sm:text-lg"
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={380}>
              <figure className="border-flame/40 mt-12 border-l pl-6">
                <blockquote className="font-display text-2xl leading-snug italic sm:text-3xl">
                  {profile.tagline}
                </blockquote>
                <figcaption className="eyebrow text-mute mt-4">
                  — {profile.handle}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
