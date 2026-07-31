import Hero from "../sections/Hero";
import Stats from "../sections/Stats";
import About from "../sections/About";
import Worlds from "../sections/Worlds";
import GalleryPreview from "../sections/GalleryPreview";
import Partners from "../sections/Partners";
import ContactCTA from "../sections/ContactCTA";
import Marquee from "../components/ui/Marquee";
import { profile } from "../data/site";
import usePageMeta from "../lib/usePageMeta";

const TICKER = [
  "Fashion",
  "Beauty",
  "Get ready with me",
  "Reels that convert",
  "Mumbai",
  "Squamish",
  "Brand collabs",
  "UGC",
];

export default function Home() {
  usePageMeta({
    title: `${profile.name} — Creator, ${profile.locations.join(" & ")}`,
    description: profile.intro,
  });

  return (
    <>
      <Hero />

      {/* <div className="border-cream/8 text-cream/70 border-y py-7">
        <Marquee items={TICKER} />
      </div> */}

      {/* <Stats /> */}
      <About />
      {/* <Worlds /> */}
      <GalleryPreview />
      {/* <Partners /> */}
      <ContactCTA />
    </>
  );
}
