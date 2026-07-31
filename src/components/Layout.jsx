import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";

/**
 * App shell: fixed nav, page outlet, footer. Also handles scrolling to `#hash`
 * targets after a cross-page navigation, which ScrollRestoration doesn't do.
 */
export default function Layout() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.querySelector(hash);
    if (!target) return;

    // Wait a frame so the incoming page has painted before measuring.
    const id = requestAnimationFrame(() =>
      target.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
    return () => cancelAnimationFrame(id);
  }, [hash]);

  return (
    <div className="bg-ink text-cream grain min-h-screen">
      <a
        href="#main"
        className="focus:bg-flame focus:text-cream sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:px-5 focus:py-2.5 focus:text-sm"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}
