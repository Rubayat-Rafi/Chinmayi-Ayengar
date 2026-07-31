import { services } from "../data/site";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";

export default function Services() {
  return (
    <section id="packages" className="scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label="Packages"
          title={
            <>
              What you can
              <span className="text-outline italic"> book</span>
            </>
          }
          lead="Start with one of these or mix them into something custom — every rate is a starting point, not a wall."
          align="center"
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 90}>
              <article
                className={`group relative flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 ${
                  service.featured
                    ? "border-flame/40 bg-flame/[0.06] hover:border-flame/70"
                    : "border-cream/8 bg-ink-card/40 hover:border-cream/25"
                }`}
              >
                {service.featured && (
                  <span className="bg-flame text-cream eyebrow absolute -top-2.5 left-7 rounded-full px-3 py-1 text-[0.55rem]">
                    Most booked
                  </span>
                )}

                <p className="eyebrow text-mute text-[0.55rem]">
                  0{i + 1}
                </p>

                <h3 className="font-display mt-4 text-2xl">{service.title}</h3>

                <p className="text-blush mt-2 text-sm">{service.price}</p>

                <p className="text-mute mt-5 text-sm leading-relaxed">
                  {service.summary}
                </p>

                <ul className="border-cream/8 mt-7 space-y-3 border-t pt-6">
                  {service.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm">
                      <Icon
                        name="check"
                        size={15}
                        className="text-flame mt-0.5 shrink-0"
                      />
                      <span className="text-cream/85">{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p className="text-mute mt-10 text-center text-xs">
            Rates vary with usage rights, exclusivity and turnaround. Ask for the
            full rate card.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
