import { memo } from "react";
import { profile, socials } from "../data/profile";
import { CartoonPlanet } from "./art";

const quick = [
  { name: "Home", id: "home" }, { name: "Profile", id: "about" }, { name: "Skills", id: "skills" },
  { name: "Journey", id: "journey" }, { name: "Projects", id: "projects" }, { name: "GitHub", id: "github" },
  { name: "Contact", id: "contact" },
];

/* Waving alien on a tiny planet */
const WavingAlien = () => (
  <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
    <circle cx="60" cy="104" r="34" fill="var(--green)" stroke="var(--ink)" strokeWidth="4" />
    <ellipse cx="46" cy="98" rx="7" ry="4" fill="#2FB877" />
    <g>
      <ellipse cx="60" cy="58" rx="16" ry="19" fill="#B9F6FC" stroke="var(--ink)" strokeWidth="4" />
      <circle cx="54" cy="54" r="4" fill="var(--ink)" />
      <circle cx="66" cy="54" r="4" fill="var(--ink)" />
      <path d="M54 66 q6 5 12 0" stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <line x1="56" y1="40" x2="52" y2="30" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="64" y1="40" x2="68" y2="30" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="51" cy="28" r="3.5" fill="var(--pink)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="69" cy="28" r="3.5" fill="var(--pink)" stroke="var(--ink)" strokeWidth="2.5" />
      <g style={{ transformOrigin: "78px 66px", animation: "wobble 1.6s ease-in-out infinite" }}>
        <line x1="74" y1="66" x2="88" y2="52" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="90" cy="50" r="4.5" fill="#B9F6FC" stroke="var(--ink)" strokeWidth="3" />
      </g>
    </g>
  </svg>
);

const Footer = memo(() => (
  <footer className="relative z-10 mt-8 px-5 sm:px-8 md:px-16 pb-10" role="contentinfo">
    <div className="comic-panel max-w-6xl mx-auto p-7 md:p-9" style={{ borderTopColor: "var(--pink)", borderTopWidth: 6 }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.3fr_1fr_1fr] gap-8">
        <div>
          <p className="text-xl font-extrabold display-outline" style={{ color: "var(--cyan)", fontFamily: "var(--font-display)" }}>
            NISCHAL KC
          </p>
          <p className="text-sm mt-2 max-w-[240px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Computer engineering student & builder from {profile.location}. Thanks for flying through my universe. 🛸
          </p>
          <div className="flex gap-2.5 mt-4">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "var(--panel-2)", border: "3px solid var(--ink)", boxShadow: "2px 2px 0 var(--shadow)", color: "var(--text)" }}>
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <p className="ui-label text-[10px] font-bold mb-3" style={{ color: "var(--muted)" }}>Destinations</p>
          {quick.map((l) => (
            <button
              key={l.id}
              onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" })}
              className="block text-sm font-bold mb-2 cursor-pointer"
              style={{ color: "var(--text)", background: "none", border: "none", padding: 0, fontFamily: "var(--font-body)" }}
            >
              ✦ {l.name}
            </button>
          ))}
        </nav>

        <div className="flex items-start justify-between gap-4">
          <address className="not-italic">
            <p className="ui-label text-[10px] font-bold mb-3" style={{ color: "var(--muted)" }}>Channels</p>
            <a href={`mailto:${profile.email}`} className="block text-sm font-bold mb-2 break-all" style={{ color: "var(--text)" }}>{profile.email}</a>
            <a href={`https://github.com/${profile.githubUser}`} target="_blank" rel="noopener noreferrer" className="block text-sm font-bold mb-2" style={{ color: "var(--text)" }}>github.com/{profile.githubUser}</a>
            <p className="text-sm font-bold" style={{ color: "var(--text)" }}>{profile.location}</p>
          </address>
          <div className="shrink-0 hidden sm:block anim-bob"><WavingAlien /></div>
        </div>
      </div>

      <div className="mt-8 pt-5 flex flex-wrap items-center justify-center gap-3 text-xs" style={{ borderTop: "2.5px dashed var(--line)", color: "var(--muted)" }}>
        <CartoonPlanet kind="lab" size={26} />
        <span>© 2026 <strong style={{ color: "var(--text)" }}>Nischal KC</strong> · Built with React, Tailwind CSS & Framer Motion</span>
      </div>
    </div>
  </footer>
));
Footer.displayName = "Footer";

export default Footer;
