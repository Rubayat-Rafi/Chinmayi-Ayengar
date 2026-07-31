import { useState } from "react";
import { profile, services, socials } from "../data/site";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";
import Glow from "../components/ui/Glow";

/**
 * Static-site friendly brief form: it composes a pre-filled email and hands it
 * to the visitor's mail client, so there's no backend to run or pay for.
 *
 * To collect submissions server-side instead, point `onSubmit` at a form
 * endpoint (Formspree, Getform, Netlify Forms) — the field names below are
 * already sensible keys.
 */

const BUDGETS = [
  "Under ₹15,000",
  "₹15,000 – ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000+",
  "Gifted / product only",
];

const field =
  "w-full rounded-xl border border-cream/12 bg-ink-card/60 px-4 py-3.5 text-sm text-cream placeholder:text-mute/60 transition-colors duration-300 focus:border-flame focus:outline-none";

export default function InquiryForm() {
  const [sent, setSent] = useState(false);
  const collab = socials.find((s) => !s.primary) ?? socials[0];

  function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    const subject = `Collab enquiry — ${data.brand || "New brand"}`;
    const body = [
      `Brand: ${data.brand}`,
      `Contact: ${data.name} (${data.email})`,
      `Interested in: ${data.package}`,
      `Budget: ${data.budget}`,
      `Timeline: ${data.timeline || "Flexible"}`,
      "",
      "Brief:",
      data.message,
    ].join("\n");

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <section id="inquiry" className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32">
      <Glow className="-bottom-40 -left-40" size={560} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* ---------- Pitch ---------- */}
          <div>
            <Reveal>
              <p className="eyebrow text-flame">Send a brief</p>
            </Reveal>

            <Reveal delay={90}>
              <h2 className="font-display mt-6 text-4xl leading-[1.05] sm:text-5xl">
                Tell me about
                <span className="text-outline italic"> the brand</span>
              </h2>
            </Reveal>

            <Reveal delay={180}>
              <p className="text-mute mt-6 leading-relaxed">
                Fill this in and it opens a pre-written email — or skip it and
                just DM me, whichever's faster for you.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-10 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group border-cream/8 hover:border-cream/25 flex items-center gap-4 rounded-2xl border p-4 transition-colors"
                >
                  <span className="bg-flame/12 text-flame flex h-11 w-11 items-center justify-center rounded-full">
                    <Icon name="mail" size={18} />
                  </span>
                  <span>
                    <span className="eyebrow text-mute block text-[0.55rem]">
                      Email
                    </span>
                    <span className="text-sm">{profile.email}</span>
                  </span>
                </a>

                <a
                  href={collab.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group border-cream/8 hover:border-cream/25 flex items-center gap-4 rounded-2xl border p-4 transition-colors"
                >
                  <span className="bg-flame/12 text-flame flex h-11 w-11 items-center justify-center rounded-full">
                    <Icon name="instagram" size={18} />
                  </span>
                  <span>
                    <span className="eyebrow text-mute block text-[0.55rem]">
                      Instagram
                    </span>
                    <span className="text-sm">{collab.handle}</span>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* ---------- Form ---------- */}
          <Reveal delay={200}>
            {sent ? (
              <div className="border-flame/30 bg-flame/[0.06] flex h-full flex-col items-center justify-center rounded-3xl border p-12 text-center">
                <span className="bg-flame/15 text-flame flex h-14 w-14 items-center justify-center rounded-full">
                  <Icon name="check" size={26} />
                </span>
                <h3 className="font-display mt-6 text-3xl">Your email's ready</h3>
                <p className="text-mute mt-4 max-w-sm text-sm leading-relaxed">
                  Your mail app should have opened with everything filled in. If
                  it didn't, send the brief straight to{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-blush underline underline-offset-4"
                  >
                    {profile.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-mute hover:text-cream mt-8 text-sm underline underline-offset-4 transition-colors"
                >
                  Write another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border-cream/8 bg-ink-card/40 rounded-3xl border p-6 sm:p-9"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                      Your name *
                    </span>
                    <input
                      required
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Riya Sharma"
                      className={field}
                    />
                  </label>

                  <label className="block">
                    <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                      Brand *
                    </span>
                    <input
                      required
                      name="brand"
                      type="text"
                      placeholder="Brand name"
                      className={field}
                    />
                  </label>

                  <label className="block">
                    <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                      Email *
                    </span>
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@brand.com"
                      className={field}
                    />
                  </label>

                  <label className="block">
                    <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                      Timeline
                    </span>
                    <input
                      name="timeline"
                      type="text"
                      placeholder="Live by mid-March"
                      className={field}
                    />
                  </label>

                  <label className="block">
                    <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                      Package
                    </span>
                    <select name="package" defaultValue="" className={field}>
                      <option value="">Not sure yet</option>
                      {services.map((service) => (
                        <option key={service.title} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                      Budget
                    </span>
                    <select name="budget" defaultValue="" className={field}>
                      <option value="">Prefer to discuss</option>
                      {BUDGETS.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="mt-5 block">
                  <span className="eyebrow text-mute mb-2.5 block text-[0.55rem]">
                    The brief *
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="What's the product, who's it for, and what does a win look like?"
                    className={`${field} resize-y`}
                  />
                </label>

                <button
                  type="submit"
                  className="bg-flame text-cream group mt-7 flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff5a80]"
                >
                  Send the brief
                  <Icon
                    name="arrow"
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <p className="text-mute mt-4 text-center text-xs">
                  Opens your email app with everything pre-filled.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
