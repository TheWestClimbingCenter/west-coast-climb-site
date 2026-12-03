import { useState } from "react";
import { Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-navy py-24 text-secondary-foreground sm:py-32">
      <div className="container-pad max-w-3xl">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {t.faq.eyebrow}
          </span>
          <h2 className="mt-3 text-4xl text-secondary-foreground sm:text-5xl">{t.faq.title}</h2>
        </Reveal>
        <div className="space-y-3">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            const answerId = `faq-answer-${i}`;
            return (
              <Reveal key={item.q} delay={Math.min(i * 45, 180)}>
                <div
                  className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-primary/30 bg-secondary-foreground/[0.07]"
                      : "border-secondary-foreground/10 bg-secondary-foreground/[0.035] hover:border-secondary-foreground/20"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 rounded-xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="font-semibold text-secondary-foreground">{item.q}</span>
                    <Plus
                      aria-hidden="true"
                      className={`h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                  <div
                    id={answerId}
                    className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 leading-relaxed text-secondary-foreground/65">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
