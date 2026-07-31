import { Link } from "react-router";
import { credit, nav, profile, socials } from "../data/site";
import Icon from "./ui/Icon";
import Glow from "./ui/Glow";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-cream/8 relative overflow-hidden border-t">
      <Glow className="-bottom-72 left-1/2 -translate-x-1/2" size={700} />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl leading-tight sm:text-5xl">
              {profile.firstName}
              <span className="text-flame">.</span>
            </p>
            <p className="text-mute mt-4 max-w-sm text-sm leading-relaxed">
              {profile.tagline} Based between {profile.locations.join(" and ")},
              making content for brands that want a young audience.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="text-cream hover:text-flame mt-6 inline-flex items-center gap-2 text-sm transition-colors"
            >
              <Icon name="mail" size={16} />
              {profile.email}
            </a>
          </div>

          <nav>
            <p className="eyebrow text-mute">Pages</p>
            <ul className="mt-5 space-y-3">
              {nav.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-cream/85 hover:text-flame text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-mute">Elsewhere</p>
            <ul className="mt-5 space-y-3">
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group text-cream/85 hover:text-flame inline-flex items-center gap-2 text-sm transition-colors"
                  >
                    <Icon name={social.icon} size={16} />
                    {social.handle}
                    <Icon
                      name="arrowUpRight"
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rule-fade mt-16" />

        <div className="text-mute mt-8 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>

          <p>
            Developed by{" "}
            <a
              href={credit.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-cream/80 hover:text-flame underline-offset-4 transition-colors hover:underline"
            >
              {credit.name}
            </a>
          </p>

          <p className="flex items-center gap-2">
            <span className="bg-flame h-1.5 w-1.5 animate-pulse rounded-full" />
            {profile.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}
