import { profile, stats } from "../data/site";
import { portrait } from "../lib/media";
import Button from "../components/ui/Button";
import Glow from "../components/ui/Glow";
import Icon from "../components/ui/Icon";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      <Glow className="animate-drift -top-40 -left-40" size={620} />
      <Glow
        className="animate-drift -right-52 bottom-0"
        color="var(--color-gold)"
        size={560}
      />

      {/* Faint vertical rules for an editorial grid feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="grid h-full grid-cols-2 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border-cream/4 border-l last:border-r" />
          ))}
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8 lg:px-12">
        {/* ---------- Copy ---------- */}
        <div>
          <p className="eyebrow text-blush flex items-center gap-3">
            <span className="bg-flame h-1.5 w-1.5 animate-pulse rounded-full" />
            {profile.availability}
          </p>

          <h1 className="mt-7 leading-[0.86]">
            <span className="font-display block text-[clamp(3.4rem,13vw,10.5rem)] font-normal tracking-[-0.02em]">
              {profile.firstName}
            </span>
            <span className="font-display text-outline block text-[clamp(3.4rem,13vw,10.5rem)] italic">
              {profile.lastName}
            </span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            {profile.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-4">
                {i > 0 && <span className="bg-cream/25 h-3 w-px" />}
                <span className="eyebrow text-mute">{role}</span>
              </span>
            ))}
          </div>

          <p className="font-display text-blush mt-8 max-w-lg text-2xl italic sm:text-3xl">
            “{profile.tagline}”
          </p>

          <p className="text-mute mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button to="/collab">
              Work with me
              <Icon
                name="arrow"
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Button to="/portfolio" variant="ghost">
              See the portfolio
            </Button>
          </div>

          <dl className="border-cream/8 mt-14 grid max-w-lg grid-cols-3 gap-6 border-t pt-8">
            {stats.slice(0, 3).map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl sm:text-4xl">
                  {stat.value}
                </dd>
                <p className="eyebrow text-mute mt-2 text-[0.6rem]">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- Portrait ---------- */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="animate-float relative">
            <div className="border-cream/10 bg-ink-card relative aspect-3/4 overflow-hidden rounded-4xl border shadow-[0_40px_120px_-40px_#000]">
              {portrait ? (
                <img
                  src={portrait}
                  alt={profile.name}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div
                  className="grain h-full w-full"
                  style={{
                    background: `radial-gradient(110% 80% at 30% 10%, rgba(255,63,108,0.42), transparent 58%),
                                 radial-gradient(120% 100% at 80% 100%, rgba(231,189,139,0.30), transparent 60%),
                                 linear-gradient(155deg, #191320, #0a080e)`,
                  }}
                >
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                    <span className="font-display text-cream/12 text-[8rem] leading-none italic">
                      CA
                    </span>
                    <span className="eyebrow text-cream/30 px-8">
                      Add portrait.jpg to src/assets
                    </span>
                  </div>
                </div>
              )}

              {/* Scrim: grounds the photo in the dark palette and keeps the
                  floating chips legible over it. */}
              <div className="from-ink via-ink/10 to-ink/30 pointer-events-none absolute inset-0 bg-linear-to-t" />
            </div>

            {/* Floating chips */}
            <div className="glass absolute -top-5 -left-5 rounded-2xl px-4 py-3 sm:-left-9">
              <p className="font-display text-2xl">{stats[0].value}</p>
              <p className="eyebrow text-mute text-[0.55rem]">
                {stats[0].label}
              </p>
            </div>

            <div className="glass absolute -right-3 -bottom-5 flex items-center gap-2.5 rounded-full px-4 py-3 sm:-right-7">
              <Icon name="pin" size={15} className="text-flame" />
              <span className="text-xs tracking-wide">
                {profile.locations.join(" ⇄ ")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-7 hidden justify-center lg:flex">
        <div className="flex flex-col items-center gap-2">
          <span className="eyebrow text-mute text-[0.55rem]">Scroll</span>
          <span className="border-cream/15 relative flex h-9 w-5 justify-center rounded-full border pt-1.5">
            <span className="bg-flame animate-scroll-cue h-1.5 w-1.5 rounded-full" />
          </span>
        </div>
      </div>
    </section>
  );
}
