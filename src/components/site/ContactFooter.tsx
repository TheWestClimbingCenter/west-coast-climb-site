import { Mail, MapPin, Clock, Instagram, Phone, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import logoWhite from "@/assets/logo-white.png";
import { Reveal } from "./Reveal";

export function ContactFooter() {
  const { t } = useI18n();
  return (
    <footer id="contact" className="bg-navy text-secondary-foreground">
      <div className="container-pad py-20 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal>
            <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase">
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl">{t.contact.title}</h2>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    {t.contact.hours}
                  </div>
                  <div className="mt-1 text-white">{t.contact.hoursWeek}</div>
                  <div className="text-white">{t.contact.hoursWeekend}</div>
                  <div className="text-white">{t.contact.hoursHolidays}</div>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    {t.contact.address}
                  </div>
                  <div className="mt-1 text-white">Rua da Alfândega</div>
                  <div className="text-white">2520-330 Peniche, Portugal</div>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    {t.contact.email}
                  </div>
                  <a
                    href="mailto:geral@thewestclimbing.com"
                    className="mt-1 text-white hover:text-primary block"
                  >
                    geral@thewestclimbing.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    {t.contact.phone ?? "Phone"}
                  </div>
                  <a href="tel:+351916871870" className="mt-1 text-white hover:text-primary block">
                    +351 916 871 870
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Instagram className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    {t.contact.social}
                  </div>
                  <div className="mt-1 flex gap-4">
                    <a
                      href="https://www.instagram.com/thewestclimbingcenter"
                      target="_blank"
                      rel="noopener"
                      className="text-white hover:text-primary"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.facebook.com/people/The-West-Climbing-Center/61556832601969/"
                      target="_blank"
                      rel="noopener"
                      className="text-white hover:text-primary"
                    >
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://wa.me/351916871870"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:brightness-110 transition"
              >
                <MessageCircle className="w-4 h-4" />
                {t.contact.whatsapp}
              </a>
              <a
                href="tel:+351916871870"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition"
              >
                <Phone className="w-4 h-4" />
                {t.contact.call ?? "Call"}
              </a>
            </div>
          </Reveal>

          <Reveal className="h-full" delay={100}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=39.3637271583804,-9.375506532930842"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open The West Climbing Center on Google Maps"
              className="group relative isolate block min-h-[360px] overflow-hidden rounded-2xl border border-primary/15 bg-navy lg:min-h-full cursor-pointer"
            >
              <iframe
                title="The West Climbing Center map"
                src="https://www.google.com/maps?q=39.3637271583804,-9.375506532930842&z=17&output=embed"
                className="pointer-events-none h-full min-h-[360px] w-full"
                style={{
                  filter:
                    "grayscale(1) invert(0.85) sepia(0.18) saturate(0.6) hue-rotate(165deg) brightness(0.75) contrast(1.1)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: [
                    "linear-gradient(to right, color-mix(in oklab, var(--primary) 4%, transparent) 1px, transparent 1px)",
                    "linear-gradient(to bottom, color-mix(in oklab, var(--primary) 4%, transparent) 1px, transparent 1px)",
                  ].join(", "),
                  backgroundSize: "64px 64px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/15 via-transparent to-navy/5"
              />
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="map-rope pointer-events-none absolute inset-0 h-full w-full text-primary/50"
              >
                <path className="map-rope-trace" d="M4 92V8H50V50" pathLength="1" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <path className="map-rope-dashes" d="M4 92V8H50V50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" vectorEffect="non-scaling-stroke" />
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="map-pin-pulse absolute inset-0 rounded-full bg-primary/20" />
                <span className="absolute -inset-3 rounded-full border border-primary/20" />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-navy/90 text-primary shadow-glow backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <MapPin className="h-5 w-5" strokeWidth={2.25} />
                </span>
              </div>
              <div className="absolute bottom-3 right-3 rounded-full bg-navy/80 px-3 py-1.5 text-xs text-white/90 border border-white/15 backdrop-blur-sm group-hover:border-primary group-hover:text-primary transition-colors flex items-center gap-1.5 shadow-lg">
                <span>Google Maps</span>
                <span aria-hidden="true">↗</span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-pad py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoWhite} alt="" className="h-7 w-auto opacity-80" />
            <span className="text-xs text-white/50">
              © {new Date().getFullYear()} The West Climbing Center. {t.footer.rights}
            </span>
          </div>
          <span className="text-xs text-white/40">{t.footer.credit}</span>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/351916871870"
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
