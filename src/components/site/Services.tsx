import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import {
  Mountain,
  GraduationCap,
  Trees,
  Dumbbell,
  ShoppingBag,
  PartyPopper,
  Backpack,
  Coffee,
} from "lucide-react";
import classesImg from "@/assets/classes.jpg.asset.json";
import rental1 from "@/assets/rental_1.jpg.asset.json";
import rental2 from "@/assets/rental_2.jpg.asset.json";
import rental3 from "@/assets/rental_3.jpg.asset.json";
import rental4 from "@/assets/rental_4.jpg.asset.json";
import rental5 from "@/assets/rental_5.jpg.asset.json";
import indoorStart from "@/assets/indoor_start.jpg.asset.json";
import indoor1 from "@/assets/indoor_1.jpg.asset.json";
import indoor2 from "@/assets/indoor_2.jpg.asset.json";
import indoor3 from "@/assets/indoor_3.jpg.asset.json";
import indoor4 from "@/assets/indoor_4.jpg.asset.json";
import indoor5 from "@/assets/indoor_5.jpg.asset.json";
import indoor3b from "@/assets/indoor_3b.jpg.asset.json";
import indoor9 from "@/assets/indoor_9.jpg.asset.json";
import indoorMoon from "@/assets/indoor_moon.jpg.asset.json";
import gym1 from "@/assets/gym-1.jpg.asset.json";
import gym2 from "@/assets/gym-2.jpg.asset.json";
import gym3 from "@/assets/gym-3.jpg.asset.json";
import gym4 from "@/assets/gym-4.jpg.asset.json";
import moon1 from "@/assets/moon1.jpg.asset.json";
import moon2 from "@/assets/moon2.jpg.asset.json";
import out1 from "@/assets/outdoor_1.jpg.asset.json";
import out2 from "@/assets/outdoor_2.jpg.asset.json";
import outC from "@/assets/outdoor_climbing.jpg.asset.json";
import outC1 from "@/assets/outdoor_climbing_1.jpg.asset.json";
import outC2 from "@/assets/outdoor_climbing-2.jpg.asset.json";
import out059 from "@/assets/outdoor1-059.jpg.asset.json";
import out2b from "@/assets/outdoor2.jpg.asset.json";
import out3 from "@/assets/outdoor3.jpg.asset.json";
import out4 from "@/assets/outdoor4.jpg.asset.json";
import out5 from "@/assets/outdoor5.jpg.asset.json";
import outMain from "@/assets/outdoor-main.jpg.asset.json";
import outExtra1 from "@/assets/outdoor-extra-1.jpg.asset.json";
import outExtra2 from "@/assets/outdoor-extra-2.jpg.asset.json";
import gearShop1 from "@/assets/gear-shop-1.jpg.asset.json";
import gearShop2 from "@/assets/gear-shop-2.jpg.asset.json";
import gearShop3 from "@/assets/gear-shop-3.jpg.asset.json";
import gearShop5 from "@/assets/gear-shop-5.jpg.asset.json";
import birthdayImg from "@/assets/birthday.jpg.asset.json";
import bar1 from "@/assets/bar-1.jpg.asset.json";
import bar2 from "@/assets/bar-2.jpg.asset.json";
import bar3 from "@/assets/bar-3.jpg.asset.json";
import { ImmersiveViewer } from "./ImmersiveViewer";
import { Reveal } from "./Reveal";

export function Services() {
  const { t } = useI18n();
  const items = t.services.items;

  const gymGallery = [gym1.url, gym2.url, gym3.url, gym4.url, moon1.url, moon2.url];
  const gearGallery = [gearShop2.url, gearShop3.url, gearShop1.url, gearShop5.url];
  const outdoorGallery = [
    outMain.url,
    outExtra1.url,
    outExtra2.url,
    outC.url,
    out059.url,
    outC1.url,
    out1.url,
    out2b.url,
    out3.url,
    out4.url,
    out5.url,
    outC2.url,
    out2.url,
  ];
  const rentalGallery = [rental1.url, rental2.url, rental3.url, rental4.url, rental5.url];
  const indoorGallery = [
    indoorStart.url,
    indoor1.url,
    indoor2.url,
    indoor3.url,
    indoor4.url,
    indoor5.url,
    indoor3b.url,
    indoor9.url,
    indoorMoon.url,
  ];
  const barGallery = [bar3.url, bar2.url, bar1.url];

  const cards: Array<{
    key: keyof typeof items;
    icon: typeof Mountain;
    img: string;
    span?: string;
    gallery?: string[];
  }> = [
    {
      key: "indoor",
      icon: Mountain,
      img: indoorStart.url,
      gallery: indoorGallery,
      span: "md:col-span-2 md:row-span-2",
    },
    { key: "classes", icon: GraduationCap, img: classesImg.url, gallery: [classesImg.url] },
    { key: "outdoor", icon: Trees, img: outMain.url, gallery: outdoorGallery },
    { key: "gym", icon: Dumbbell, img: gym1.url, gallery: gymGallery },
    { key: "rental", icon: Backpack, img: rental1.url, gallery: rentalGallery },
    { key: "gear", icon: ShoppingBag, img: gearShop2.url, gallery: gearGallery },
    { key: "bar", icon: Coffee, img: bar3.url, gallery: barGallery },
    { key: "birthday", icon: PartyPopper, img: birthdayImg.url },
  ];

  const [viewer, setViewer] = useState<{ images: string[]; alt: string } | null>(null);

  return (
    <section
      id="services"
      className="relative bg-navy py-24 text-secondary-foreground sm:py-32 topo-bg-dark"
    >
      <div className="container-pad">
        <Reveal className="mb-14 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {t.services.eyebrow}
          </span>
          <h2 className="mt-3 text-4xl text-secondary-foreground sm:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-4 text-lg text-secondary-foreground/65">{t.services.subtitle}</p>
        </Reveal>

        <Reveal className="mb-14" delay={80}>
          <div className="rounded-3xl border border-secondary-foreground/10 bg-secondary-foreground/[0.045] p-6 sm:p-8">
            <p className="text-sm font-semibold text-secondary-foreground/70">
              {t.services.levels.caption}
            </p>
            <div className="relative mt-8 grid gap-5 sm:grid-cols-3 sm:gap-8">
              <div
                aria-hidden="true"
                className="absolute bottom-5 left-5 top-5 w-px bg-secondary-foreground/15 sm:bottom-auto sm:left-[16.666%] sm:right-[16.666%] sm:top-5 sm:h-px sm:w-auto"
              />
              {(["beginner", "intermediate", "advanced"] as const).map((level, index) => (
                <div
                  key={level}
                  className="relative z-10 flex items-center gap-4 sm:flex-col sm:gap-3 sm:text-center"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/45 bg-navy text-xs font-bold tracking-wider text-primary shadow-[0_0_0_5px_color-mix(in_oklab,var(--navy)_92%,transparent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold text-secondary-foreground sm:text-base">
                    {t.services.levels[level]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[220px]">
          {cards.map(({ key, icon: Icon, img, span, gallery }, index) => {
            const item = items[key as keyof typeof items];
            const images = gallery ?? [img];
            return (
              <Reveal key={key} className={span ?? ""} delay={(index % 4) * 70}>
                <article
                  onClick={() => setViewer({ images, alt: item.title })}
                  className="group relative h-full cursor-pointer overflow-hidden rounded-2xl border border-secondary-foreground/10 bg-navy-light shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/35 hover:shadow-soft motion-reduce:hover:translate-y-0"
                >
                  <img
                    src={img}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/10" />
                  <div className="relative flex h-full min-h-[220px] flex-col justify-end p-5 text-secondary-foreground">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/90 transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-snug text-secondary-foreground/80">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ImmersiveViewer
        open={!!viewer}
        images={viewer?.images ?? []}
        alt={viewer?.alt ?? ""}
        onClose={() => setViewer(null)}
      />
    </section>
  );
}
