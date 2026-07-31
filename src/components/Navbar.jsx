import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { nav, profile, socials } from "../data/site";
import Icon from "./ui/Icon";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const instagram = socials.find((s) => s.primary) ?? socials[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile sheet whenever the route changes.
  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-ink/80 border-cream/8 border-b backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — home`}
        >
          <span className="border-flame/50 text-flame font-display group-hover:bg-flame group-hover:text-ink flex h-10 w-10 items-center justify-center rounded-full border text-lg transition-colors duration-400">
            C
          </span>
          <span className="hidden sm:block">
            <span className="font-display block text-base leading-tight tracking-wide">
              {profile.name}
            </span>
            <span className="eyebrow text-mute block text-[0.6rem]">
              {profile.locations.join(" · ")}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative text-sm tracking-wide transition-colors duration-300 ${
                  isActive ? "text-cream" : "text-mute hover:text-cream"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`bg-flame absolute -bottom-1.5 left-0 h-px transition-all duration-400 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={instagram.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Instagram"
            className="text-mute hover:text-flame hidden transition-colors sm:block"
          >
            <Icon name="instagram" size={20} />
          </a>

          <Link
            to="/collab"
            className="border-cream/15 text-cream hover:border-flame hover:bg-flame hidden rounded-full border px-5 py-2.5 text-sm tracking-wide transition-all duration-300 md:block"
          >
            Let's collab
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="border-cream/15 text-cream flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={`bg-ink/95 overflow-hidden backdrop-blur-xl transition-[max-height,opacity] duration-500 md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 pt-2 pb-8">
          {nav.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `border-cream/8 font-display border-b py-4 text-2xl transition-colors ${
                  isActive ? "text-flame" : "text-cream"
                }`
              }
            >
              <span className="text-mute mr-4 font-sans text-xs">
                0{i + 1}
              </span>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/collab"
            className="bg-flame text-cream mt-6 rounded-full px-6 py-3.5 text-center text-sm tracking-wide"
          >
            Let's collab
          </Link>
        </nav>
      </div>
    </header>
  );
}
