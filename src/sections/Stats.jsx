import { audience, stats } from "../data/site";
import Reveal from "../components/ui/Reveal";

export default function Stats() {
  return (
    <section className="border-cream/8 bg-ink-soft/60 border-y py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              className="border-cream/8 px-0 sm:px-8 lg:border-l lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-display text-5xl leading-none sm:text-6xl">
                {stat.value}
              </p>
              <p className="eyebrow text-blush mt-4">{stat.label}</p>
              <p className="text-mute mt-1.5 text-sm">{stat.detail}</p>
            </Reveal>
          ))}
        </div>

        {/* <Reveal delay={200}>
          <div className="border-cream/8 mt-16 flex flex-wrap items-center gap-x-10 gap-y-5 border-t pt-8">
            <p className="eyebrow text-mute">Audience</p>
            {audience.map((item) => (
              <p key={item.label} className="text-sm">
                <span className="text-mute">{item.label}: </span>
                <span className="text-cream">{item.value}</span>
              </p>
            ))}
          </div>
        </Reveal> */}
      </div>
    </section>
  );
}
