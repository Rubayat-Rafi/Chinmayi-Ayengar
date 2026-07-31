import { process } from "../data/site";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";

export default function Process() {
  return (
    <section className="border-cream/8 bg-ink-soft/50 border-y py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label="How it works"
          title={
            <>
              Brief to live in
              <span className="text-outline italic"> four steps</span>
            </>
          }
        />

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 100} as="li" className="relative">
              <div className="flex items-center gap-4">
                <span className="border-flame/40 text-flame font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-lg">
                  {i + 1}
                </span>
                <span className="bg-cream/10 hidden h-px flex-1 lg:block" />
              </div>

              <h3 className="font-display mt-6 text-xl">{step.title}</h3>
              <p className="text-mute mt-3 text-sm leading-relaxed">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
