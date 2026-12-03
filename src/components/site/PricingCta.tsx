import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { Reveal } from "./Reveal";

interface Props {
  onOpenPricing: () => void;
}

export function PricingCta({ onOpenPricing }: Props) {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-secondary-foreground sm:py-32">
      <img
        src={hero}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-sm"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-primary/20" />
      <Reveal className="container-pad relative max-w-3xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          {t.nav.prices}
        </span>
        <h2 className="mt-4 text-4xl leading-[1.05] sm:text-6xl">{t.pricingCta.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-secondary-foreground/75">
          {t.pricingCta.text}
        </p>
        <button
          onClick={onOpenPricing}
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-glow transition hover:brightness-110"
        >
          {t.pricingCta.btn}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </Reveal>
    </section>
  );
}
