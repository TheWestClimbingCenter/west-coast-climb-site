import { Snowflake } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function ChristmasTicker() {
  const { lang } = useI18n();

  const text =
    lang === "pt"
      ? "Fechado nos dias 24 e 25 de Dezembro e 31 de Dezembro e 1 de Janeiro. Restantes dias: horário habitual."
      : "We're closed on December 24 & 25 and December 31 & January 1. All other days: regular opening hours.";

  const item = (
    <span className="inline-flex items-center gap-2 px-8 whitespace-nowrap text-xs font-semibold tracking-wide">
      <Snowflake className="w-3.5 h-3.5 text-[#092D3B]/70" />
      <span>{text}</span>
      <Snowflake className="w-3.5 h-3.5 text-[#092D3B]/70" />
    </span>
  );

  const group = (
    <div className="inline-flex items-center">
      {item}
      {item}
      {item}
    </div>
  );

  return (
    <aside
      role="region"
      aria-label="Holiday hours announcement"
      className="relative z-50 h-[34px] w-full overflow-hidden bg-[#F1EBDD] text-[#092D3B] border-b border-[#092D3B]/10 select-none"
    >
      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          display: inline-flex;
          width: max-content;
          animation: ticker-scroll 32s linear infinite;
        }
        .ticker-wrapper:hover .animate-ticker {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ticker {
            animation: none;
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <div className="ticker-wrapper flex h-full items-center overflow-hidden">
        <div className="animate-ticker">
          {group}
          {group}
        </div>
      </div>
    </aside>
  );
}
