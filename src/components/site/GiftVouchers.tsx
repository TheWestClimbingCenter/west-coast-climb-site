import { ArrowRight, Download, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import voucherImage from "@/assets/voucher.png.asset.json";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";

const whatsappUrl = `https://wa.me/351916871870?text=${encodeURIComponent(
  "Hi! I'd like to enquire about a gift voucher.",
)}`;

export function GiftVouchers() {
  const { t } = useI18n();
  const content = t.giftVouchers;

  return (
    <section id="gift-vouchers" className="bg-navy py-20 text-secondary-foreground sm:py-28">
      <div className="container-pad grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="min-w-0">
          <div
            className="voucher-perspective mx-auto w-full max-w-md lg:w-[60%] lg:max-w-sm"
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
              event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--tilt-x", "0deg");
              event.currentTarget.style.setProperty("--tilt-y", "0deg");
            }}
          >
            <div className="voucher-photo relative overflow-hidden rounded-2xl border border-secondary-foreground/10 shadow-soft">
              <img
            src={voucherImage.url}
            alt={content.imageAlt}
            width={1086}
            height={1448}
            loading="lazy"
                className="block h-auto w-full object-contain"
              />
              <span className="voucher-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
            </div>
          </div>
        </Reveal>

        <Reveal className="min-w-0" delay={100}>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {content.eyebrow}
          </span>
          <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">{content.title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-secondary-foreground/75">
            {content.subtitle}
          </p>

          <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {content.ideasLabel}
          </p>
          <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {content.ideas.map((idea, index) => (
              <Reveal key={idea.title} delay={index * 60}>
                <div className="border-t border-secondary-foreground/15 pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-base leading-snug">{idea.title}</h3>
                    <span className="shrink-0 text-sm font-bold text-primary">{idea.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/70">
                    {idea.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-secondary-foreground/65">
            {content.ideasNote}
          </p>

          <div className="mt-7">
            <p className="text-sm font-semibold">{content.availableLabel}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-secondary-foreground/75">
              <span className="inline-flex items-center gap-2">
                <Download className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {content.digital}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {content.physical}
              </span>
            </div>
          </div>

          <Button asChild className="group mt-8 h-auto w-full rounded-full px-7 py-4 text-center text-sm font-bold shadow-glow hover:brightness-110 sm:w-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.cta}
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
