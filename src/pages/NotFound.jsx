import { profile } from "../data/site";
import usePageMeta from "../lib/usePageMeta";
import Button from "../components/ui/Button";
import Glow from "../components/ui/Glow";
import Icon from "../components/ui/Icon";

export default function NotFound() {
  usePageMeta({ title: `Page not found — ${profile.name}` });

  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden py-32">
      <Glow className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size={560} />

      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="eyebrow text-flame">Error 404</p>

        <h1 className="font-display mt-6 text-[clamp(4rem,18vw,11rem)] leading-none italic">
          Oops
        </h1>

        <p className="text-mute mt-6 leading-relaxed">
          This page doesn't exist — or it got deleted like a post that didn't
          hit. Let's get you back to something good.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/">
            Back home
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
      </div>
    </section>
  );
}
