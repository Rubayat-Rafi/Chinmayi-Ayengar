import { useState } from "react";
import { faqs } from "../data/site";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            label="FAQ"
            title={
              <>
                Before you
                <span className="text-outline italic"> ask</span>
              </>
            }
          />

          <div className="divide-cream/8 border-cream/8 divide-y border-t border-b">
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              return (
                <Reveal key={faq.q} delay={i * 70}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`text-base transition-colors duration-300 sm:text-lg ${
                          open ? "text-cream" : "text-cream/80 group-hover:text-cream"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <span
                        className={`border-cream/15 text-mute group-hover:border-flame group-hover:text-flame mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ${
                          open ? "border-flame text-flame rotate-180" : ""
                        }`}
                      >
                        <Icon name="chevronDown" size={15} />
                      </span>
                    </button>
                  </h3>

                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      open
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-mute max-w-2xl pb-7 text-sm leading-relaxed sm:text-base">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
