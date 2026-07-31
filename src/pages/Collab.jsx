import { audience, profile, stats } from "../data/site";
import usePageMeta from "../lib/usePageMeta";
import Services from "../sections/Services";
import Process from "../sections/Process";
import FAQ from "../sections/FAQ";
import InquiryForm from "../sections/InquiryForm";
import Reveal from "../components/ui/Reveal";
import Glow from "../components/ui/Glow";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";

export default function Collab() {
  usePageMeta({
    title: `Work with me — ${profile.name}`,
    description:
      "Collaboration packages, rates and audience data for brands working with Chinmayi Ayengar. Reels, Stories, UGC and long-term ambassadorships.",
  });

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <Glow className="-top-40 -left-32" size={600} />
        <Glow
          className="top-20 -right-40"
          color="var(--color-gold)"
          size={480}
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-flame flex items-center gap-3">
                  <span className="bg-flame h-1.5 w-1.5 animate-pulse rounded-full" />
                  {profile.availability}
                </p>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="font-display mt-7 text-[clamp(2.8rem,9vw,6.5rem)] leading-[0.9]">
                  Work with
                  <span className="text-outline block italic">me</span>
                </h1>
              </Reveal>

              <Reveal delay={180}>
                <p className="text-mute mt-8 max-w-xl text-base leading-relaxed sm:text-lg">
                  {stats[0].value} people who came for the fits and stayed for
                  the recommendations. Here's what it costs to get in front of
                  them, and exactly what you get back.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Button to="/collab#inquiry">
                    Send a brief
                    <Icon
                      name="arrow"
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Button>
                  {/* <Button to="/collab#packages" variant="ghost">
                    See packages
                  </Button> */}
                </div>
              </Reveal>
            </div>

            {/* Media-kit card */}
            <Reveal delay={220}>
              <div className="glass rounded-3xl p-7">
                <p className="eyebrow text-mute">Media kit — at a glance</p>

                <dl className="mt-7 space-y-5">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="border-cream/8 flex items-baseline justify-between gap-4 border-b pb-4 last:border-0 last:pb-0"
                    >
                      <dt className="text-mute text-sm">{stat.label}</dt>
                      <dd className="font-display text-2xl">{stat.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="border-cream/8 mt-7 border-t pt-6">
                  <p className="eyebrow text-mute text-[0.55rem]">Audience</p>
                  <ul className="mt-4 space-y-2.5">
                    {audience.map((item) => (
                      <li
                        key={item.label}
                        className="flex justify-between gap-4 text-sm"
                      >
                        <span className="text-mute">{item.label}</span>
                        <span className="text-cream text-right">
                          {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* <Services /> */}
      <Process />
      <FAQ />
      <InquiryForm />
    </>
  );
}
