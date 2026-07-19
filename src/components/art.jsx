import { memo, useId } from "react";

/* ------------------------------------------------------------------ */
/*  Cel-shaded cartoon planet                                          */
/*  kinds: tech | ai | network | web | lab | collab | fork | sun       */
/* ------------------------------------------------------------------ */

const KIND_COLORS = {
  tech: ["#5F8BFF", "#3E5FD6"],
  ai: ["#A07BFF", "#7A55E8"],
  network: ["#53E8F5", "#2FA8C9"],
  web: ["#FF6FB5", "#E0468F"],
  lab: ["#5FE8A8", "#2FB877"],
  collab: ["#FFD84D", "#E5A93C"],
  fork: ["#FF9F51", "#E0741C"],
  sun: ["#FFD84D", "#FF9F51"],
};

export const CartoonPlanet = memo(({ kind = "tech", size = 90, ring = false, className = "", style }) => {
  const id = useId();
  const [base, dark] = KIND_COLORS[kind] || KIND_COLORS.tech;
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} style={style} aria-hidden="true">
      <defs>
        <clipPath id={`${id}-c`}><circle cx="60" cy="60" r="40" /></clipPath>
      </defs>
      {ring && (
        <ellipse cx="60" cy="64" rx="56" ry="16" fill="none" stroke="var(--ink)" strokeWidth="4.5"
          transform="rotate(-16 60 64)" />
      )}
      <circle cx="60" cy="60" r="40" fill={base} />
      <g clipPath={`url(#${id}-c)`}>
        {/* cel shadow crescent */}
        <circle cx="74" cy="72" r="42" fill={dark} />
        <circle cx="66" cy="66" r="41" fill={base} />
        {/* kind-specific surface details */}
        {kind === "tech" && (
          <g stroke="#CFE0FF" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M30 52 h20 l8 8 h14" /><path d="M38 76 h14 l6 -6 h16" />
            <circle cx="50" cy="52" r="3.5" fill="#CFE0FF" stroke="none" />
          </g>
        )}
        {kind === "ai" && (
          <g fill="#E4D6FF">
            <circle cx="46" cy="50" r="4" /><circle cx="66" cy="42" r="3" />
            <circle cx="72" cy="66" r="4.5" /><circle cx="50" cy="74" r="3" />
            <path d="M46 50 66 42 72 66 50 74z" fill="none" stroke="#E4D6FF" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        )}
        {kind === "network" && (
          <g stroke="#0A3C4C" strokeWidth="3" fill="#B9F6FC">
            <circle cx="45" cy="48" r="5" /><circle cx="70" cy="58" r="5" /><circle cx="52" cy="76" r="5" />
            <path d="M45 48 70 58 52 76z" fill="none" strokeDasharray="5 4" />
          </g>
        )}
        {kind === "web" && (
          <g fill="#FFD1E7">
            <ellipse cx="44" cy="52" rx="10" ry="6" transform="rotate(-18 44 52)" />
            <ellipse cx="70" cy="70" rx="12" ry="7" transform="rotate(-18 70 70)" />
            <circle cx="70" cy="42" r="4" />
          </g>
        )}
        {kind === "lab" && (
          <g fill={dark} opacity="0.55">
            <circle cx="46" cy="50" r="7" /><circle cx="68" cy="66" r="9" /><circle cx="60" cy="40" r="4" />
          </g>
        )}
        {kind === "collab" && (
          <g fill="#FFF1B8">
            <path d="M40 58 l8 -14 8 14z" /><path d="M62 74 l8 -14 8 14z" />
          </g>
        )}
        {kind === "fork" && (
          <g stroke="#5C2E08" strokeWidth="3.5" fill="none" strokeLinecap="round">
            <path d="M44 44 v14 a10 10 0 0 0 10 10 h6" /><circle cx="44" cy="40" r="4" fill="#FFE3C8" />
            <circle cx="64" cy="68" r="4" fill="#FFE3C8" />
          </g>
        )}
        {kind === "sun" && (
          <g fill="#FFF4C2">
            <circle cx="48" cy="52" r="6" /><circle cx="68" cy="68" r="8" />
          </g>
        )}
        {/* top-left glossy highlight */}
        <path d="M30 44 A34 34 0 0 1 52 26" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.75" />
      </g>
      <circle cx="60" cy="60" r="40" fill="none" stroke="var(--ink)" strokeWidth="4.5" />
      {ring && (
        <path d="M18 74 a56 16 -16 0 0 84 -24" fill="none" stroke="var(--ink)" strokeWidth="4.5"
          strokeLinecap="round" opacity="0" />
      )}
      {ring && (
        <ellipse cx="60" cy="64" rx="56" ry="16" fill="none" stroke={dark} strokeWidth="7"
          transform="rotate(-16 60 64)" strokeDasharray="0 62 90 200" strokeLinecap="round" />
      )}
    </svg>
  );
});
CartoonPlanet.displayName = "CartoonPlanet";

/* ------------------------------------------------------------------ */
/*  Cartoon spaceship (side view, faces right). Photo goes in cockpit. */
/* ------------------------------------------------------------------ */

export const ShipSVG = memo(({ size = 120, photo = "/hero.jpg", flame = 1, blink = true }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 160 110" width={size} height={size * 0.69} aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id={`${id}-w`}><circle cx="96" cy="48" r="17" /></clipPath>
      </defs>
      {/* exhaust flame — scales with speed */}
      <g transform={`translate(20 55) scale(${Math.max(flame, 0.35)} 1)`} style={{ transformOrigin: "20px 55px" }}>
        <path d="M20 55 L-14 44 L-2 55 L-14 66 Z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M16 55 L-4 49 L2 55 L-4 61 Z" fill="var(--yellow)" />
      </g>
      {/* rear fin */}
      <path d="M34 34 L18 16 L44 26 Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M34 76 L18 94 L44 84 Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
      {/* body */}
      <path d="M24 55 C24 30 48 20 84 20 C120 20 144 34 150 55 C144 76 120 90 84 90 C48 90 24 80 24 55 Z"
        fill="#E9EDFF" stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
      {/* belly cel shade */}
      <path d="M28 62 C40 80 70 88 100 86 C70 92 36 84 28 62 Z" fill="#B9C3EE" />
      {/* stripe */}
      <path d="M30 42 C56 32 116 32 144 48 L144 56 C114 40 58 40 30 50 Z" fill="var(--cyan)" stroke="var(--ink)" strokeWidth="3.5" />
      {/* window + pilot photo */}
      <circle cx="96" cy="48" r="17" fill="#0E1533" />
      <image href={photo} x="79" y="31" width="34" height="34" clipPath={`url(#${id}-w)`} preserveAspectRatio="xMidYMid slice" />
      <circle cx="96" cy="48" r="17" fill="none" stroke="var(--ink)" strokeWidth="4.5" />
      <path d="M84 38 A16 16 0 0 1 96 32" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      {/* antenna */}
      <line x1="70" y1="21" x2="66" y2="6" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="66" cy="5" r="4.5" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="3">
        {blink && <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />}
      </circle>
      {/* lights */}
      {[46, 58, 70].map((x, i) => (
        <circle key={x} cx={x} cy="66" r="3.5" fill={["var(--green)", "var(--pink)", "var(--cyan)"][i]} stroke="var(--ink)" strokeWidth="2.5">
          {blink && <animate attributeName="opacity" values="1;0.25;1" dur={`${1.2 + i * 0.4}s`} repeatCount="indefinite" />}
        </circle>
      ))}
    </svg>
  );
});
ShipSVG.displayName = "ShipSVG";

/* ------------------------------------------------------------------ */
/*  Robot assistant                                                    */
/* ------------------------------------------------------------------ */

export const RobotSVG = memo(({ size = 80, className = "" }) => (
  <svg viewBox="0 0 100 110" width={size} height={size * 1.1} className={className} aria-hidden="true">
    <line x1="50" y1="18" x2="50" y2="6" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
    <circle cx="50" cy="6" r="4" fill="var(--pink)" stroke="var(--ink)" strokeWidth="2.5">
      <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />
    </circle>
    <rect x="24" y="18" width="52" height="40" rx="14" fill="#DDE4FF" stroke="var(--ink)" strokeWidth="4.5" />
    <rect x="32" y="27" width="36" height="20" rx="10" fill="#101736" stroke="var(--ink)" strokeWidth="3" />
    <circle cx="43" cy="37" r="4" fill="var(--cyan)">
      <animate attributeName="r" values="4;4;1;4" keyTimes="0;0.9;0.95;1" dur="4s" repeatCount="indefinite" />
    </circle>
    <circle cx="57" cy="37" r="4" fill="var(--cyan)">
      <animate attributeName="r" values="4;4;1;4" keyTimes="0;0.9;0.95;1" dur="4s" repeatCount="indefinite" />
    </circle>
    <rect x="32" y="64" width="36" height="30" rx="10" fill="var(--purple)" stroke="var(--ink)" strokeWidth="4.5" />
    <circle cx="50" cy="78" r="6" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="3" />
    <line x1="32" y1="72" x2="18" y2="80" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
    <line x1="68" y1="72" x2="82" y2="64" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="16" cy="82" r="4.5" fill="#DDE4FF" stroke="var(--ink)" strokeWidth="3" />
    <circle cx="84" cy="62" r="4.5" fill="#DDE4FF" stroke="var(--ink)" strokeWidth="3" />
  </svg>
));
RobotSVG.displayName = "RobotSVG";

/* ------------------------------------------------------------------ */
/*  Little background friends                                          */
/* ------------------------------------------------------------------ */

export const UfoSVG = memo(({ size = 70 }) => (
  <svg viewBox="0 0 100 60" width={size} height={size * 0.6} aria-hidden="true">
    <ellipse cx="50" cy="26" rx="22" ry="16" fill="#B9F6FC" stroke="var(--ink)" strokeWidth="4" />
    <ellipse cx="50" cy="38" rx="42" ry="13" fill="var(--purple)" stroke="var(--ink)" strokeWidth="4.5" />
    {[26, 50, 74].map((x, i) => (
      <circle key={x} cx={x} cy="40" r="4" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2.5">
        <animate attributeName="opacity" values="1;0.2;1" dur={`${0.9 + i * 0.3}s`} repeatCount="indefinite" />
      </circle>
    ))}
  </svg>
));
UfoSVG.displayName = "UfoSVG";

export const SleepyMoonSVG = memo(({ size = 70 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
    <path d="M64 10 A44 44 0 1 0 92 66 A36 36 0 0 1 64 10 Z" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M50 52 q5 4 10 0" stroke="var(--ink)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M44 42 q4 -3 8 0 M60 40 q4 -3 8 0" stroke="var(--ink)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <text x="76" y="26" fontSize="15" fontFamily="var(--font-display)" fill="var(--ink)" fontWeight="800">z</text>
    <text x="85" y="16" fontSize="11" fontFamily="var(--font-display)" fill="var(--ink)" fontWeight="800">z</text>
  </svg>
));
SleepyMoonSVG.displayName = "SleepyMoonSVG";

export const FloatingAstronautSVG = memo(({ size = 64 }) => (
  <svg viewBox="0 0 90 90" width={size} height={size} aria-hidden="true">
    <circle cx="45" cy="34" r="20" fill="#EDEFFB" stroke="var(--ink)" strokeWidth="4.5" />
    <circle cx="45" cy="34" r="12" fill="#101736" stroke="var(--ink)" strokeWidth="3" />
    <circle cx="41" cy="31" r="3" fill="#fff" opacity="0.85" />
    <rect x="30" y="52" width="30" height="26" rx="12" fill="var(--orange)" stroke="var(--ink)" strokeWidth="4.5" />
    <line x1="30" y1="60" x2="16" y2="52" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
    <line x1="60" y1="60" x2="74" y2="68" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
));
FloatingAstronautSVG.displayName = "FloatingAstronautSVG";

/* comic impact lines burst */
export const ImpactLines = memo(({ size = 90, color = "var(--yellow)" }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const x1 = 50 + Math.cos(a) * 26, y1 = 50 + Math.sin(a) * 26;
      const x2 = 50 + Math.cos(a) * 46, y2 = 50 + Math.sin(a) * 46;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="5" strokeLinecap="round" />;
    })}
  </svg>
));
ImpactLines.displayName = "ImpactLines";
