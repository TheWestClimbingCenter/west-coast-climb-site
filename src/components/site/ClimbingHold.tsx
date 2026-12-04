export type HoldKind = "jug" | "pocket" | "crimp";

export function ClimbingHold({ kind }: { kind: HoldKind }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`climbing-hold hold-${kind}`}>
      {kind === "jug" && (
        <>
          <path d="M12 47C8 32 17 17 35 15C54 11 70 25 69 43C68 57 55 66 37 66C23 66 15 59 12 47Z" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth="2" />
          <path d="M20 35C28 22 53 23 60 36C53 33 47 34 40 37C31 41 25 42 20 35Z" fill="currentColor" fillOpacity=".4" stroke="currentColor" strokeWidth="2" />
          <path d="M24 47C33 53 48 53 57 46" stroke="currentColor" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="57" r="3" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {kind === "pocket" && (
        <>
          <path d="M16 57C9 46 14 24 27 17C38 10 60 16 65 31C70 47 64 64 48 67C35 70 22 65 16 57Z" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth="2" />
          <ellipse className="pocket-depth" cx="29" cy="36" rx="7" ry="10" fill="var(--navy)" stroke="currentColor" strokeWidth="2" />
          <ellipse className="pocket-depth" cx="51" cy="36" rx="7" ry="10" fill="var(--navy)" stroke="currentColor" strokeWidth="2" />
          <path d="M27 42V34M49 42V34" stroke="currentColor" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="57" r="3" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {kind === "crimp" && (
        <>
          <path d="M11 37L19 29L60 25L70 36L62 55L21 59L11 48Z" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M11 37L61 33L70 36L20 43Z" fill="currentColor" fillOpacity=".45" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 43L21 59" stroke="currentColor" strokeOpacity=".5" strokeWidth="2" />
          <circle cx="44" cy="49" r="3" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}