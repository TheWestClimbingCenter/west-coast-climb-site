import { useI18n } from "@/lib/i18n";
import aboutMain from "@/assets/about-main.jpg.asset.json";
import nunoSoares from "@/assets/nuno-soares.jpg.asset.json";
import nunoGarcia from "@/assets/nuno-garcia.jpg.asset.json";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="bg-navy py-24 text-secondary-foreground sm:py-32">
      <div className="container-pad">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="grid auto-rows-[120px] grid-cols-2 gap-3 sm:auto-rows-[150px]">
              <div className="group col-span-2 row-span-3 overflow-hidden rounded-2xl border border-secondary-foreground/10">
                <img
                  src={aboutMain.url}
                  alt="Indoor climbing gym in Peniche, Portugal"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="group row-span-2 overflow-hidden rounded-2xl border border-secondary-foreground/10">
                <img
                  src={nunoSoares.url}
                  alt="Nuno Soares, co-founder of The West Climbing Center"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="group row-span-2 overflow-hidden rounded-2xl border border-secondary-foreground/10">
                <img
                  src={nunoGarcia.url}
                  alt="Nuno Garcia, co-founder of The West Climbing Center"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:pl-4" delay={100}>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              {t.about.eyebrow}
            </span>
            <h2 className="mt-3 text-4xl leading-[1.05] text-secondary-foreground sm:text-5xl">
              {t.about.title}
            </h2>
            <p className="mt-4 text-lg text-secondary-foreground/65">{t.about.subtitle}</p>

            <div className="mt-10 max-w-xl space-y-5">
              <p className="text-lg leading-relaxed text-secondary-foreground/85">{t.about.p1}</p>
              <p className="text-lg leading-relaxed text-secondary-foreground/85">{t.about.p2}</p>
              <p className="text-lg leading-relaxed text-secondary-foreground/85">{t.about.p3}</p>
              <p className="text-base leading-relaxed text-secondary-foreground/65">{t.about.p4}</p>
            </div>

            <div className="mt-16 max-w-xl">
              {t.about.foundersTitle && (
                <h3 className="text-2xl text-secondary-foreground sm:text-3xl">{t.about.foundersTitle}</h3>
              )}
              <p className="mt-4 text-base leading-relaxed text-secondary-foreground/65">
                {t.about.foundersText}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
