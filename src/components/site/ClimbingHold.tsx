export type HoldKind = "jug" | "mono" | "crimp";

export function ClimbingHold({ kind }: { kind: HoldKind }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`climbing-hold hold-${kind}`}>
      {kind === "jug" && (
        <>
          <path
            d="M16 28C14 18 23 14 29 21C35 16 45 16 51 21C57 14 66 18 64 28C69 39 63 55 52 63C43 69 29 65 22 56C15 47 11 36 16 28Z"
            fill="currentColor"
            fillOpacity=".2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M22 31C29 25 51 25 58 31C55 39 49 44 40 44C31 44 25 39 22 31Z"
            fill="var(--navy)"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M25 34C32 38 48 38 55 34" stroke="currentColor" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
          <g className="hold-bolt">
            <circle cx="40" cy="54" r="4" fill="var(--navy)" stroke="currentColor" strokeWidth="1.5" />
            <path d="M38 54H42" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </>
      )}
      {kind === "mono" && (
        <>
          <path
            d="M40 8C53 8 62 21 62 39C62 58 53 71 40 71C27 71 18 58 18 39C18 21 27 8 40 8Z"
            fill="currentColor"
            fillOpacity=".2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M28 17C23 25 22 39 25 50" stroke="currentColor" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
          <g className="hold-opening">
            <circle cx="40" cy="47" r="10" fill="var(--navy)" stroke="currentColor" strokeWidth="2" />
            <path d="M33 44C35 39 43 37 47 42" stroke="currentColor" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g className="hold-bolt">
            <circle cx="40" cy="24" r="4" fill="var(--navy)" stroke="currentColor" strokeWidth="1.5" />
            <path d="M38 24H42" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </>
      )}
      {kind === "crimp" && (
        <g transform="translate(10 10) scale(.75)">
          <path
            d="M8 24C15 20 57 20 69 24C74 25 74 29 71 35L62 52C60 56 57 58 52 59L35 64C29 66 25 62 22 57L18 49C15 43 10 39 6 35C3 31 2 26 8 24Z"
            fill="currentColor"
            fillOpacity=".2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8 24C15 20 57 20 69 24C71 24.5 72 25.5 72 27C57 24.5 29 24 8 27C6 26 6 25 8 24Z"
            fill="currentColor"
            fillOpacity=".55"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M14 29C28 27 52 27 65 29" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5" strokeLinecap="round" />
          <g className="hold-bolt">
            <circle cx="43" cy="44" r="6" fill="var(--navy)" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="43" cy="44" r="3.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M43 42L44.7 43V45L43 46L41.3 45V43Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
          </g>
        </g>
      )}
    </svg>
  );
}
