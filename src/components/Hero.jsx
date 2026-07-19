import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartoonButton } from "./ui";
import { CartoonPlanet, RobotSVG, ImpactLines } from "./art";
import { profile, socials } from "../data/profile";
import { useReducedMotionPref } from "../hooks";
import { useSfx } from "../context/SoundContext";

const WORDS = [
  { text: "ENGINEER.", color: "var(--cyan)" },
  { text: "EXPLORER.", color: "var(--pink)" },
  { text: "BUILDER.", color: "var(--yellow)" },
];

const CODE_BITS = ["</>", "{ }", "()=>", "&&", "npm", "git"];

/* Hero — a colourful launch station floating in space. */
const Hero = memo(() => {
  const reduced = useReducedMotionPref();
  const { play } = useSfx();
  const [warp, setWarp] = useState(false);

  const explore = () => {
    play("launch");
    if (!reduced) {
      setWarp(true);
      setTimeout(() => setWarp(false), 800);
    }
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };
  const toProjects = () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <header id="home" className="relative z-10 min-h-screen flex items-center px-5 sm:px-8 md:px-16 lg:px-24 pt-28 pb-16 overflow-hidden">
      {/* colorful warp streaks when exploring */}
      <AnimatePresence>
        {warp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 65 }}
            aria-hidden="true"
          >
            {Array.from({ length: 26 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0], transition: { duration: 0.7, delay: i * 0.012 } }}
                style={{
                  position: "absolute",
                  left: `${(i * 137) % 100}%`,
                  top: 0,
                  width: 3,
                  height: "100vh",
                  transformOrigin: "top",
                  borderRadius: 4,
                  background: ["var(--cyan)", "var(--pink)", "var(--yellow)", "var(--purple)"][i % 4],
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full max-w-6xl mx-auto">
        {/* ---------- left: identity ---------- */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl">
          <motion.span
            initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="comic-chip mb-6"
            style={{ background: "var(--green)", color: "var(--ink)" }}
          >
            <span className="w-2 h-2 rounded-full bg-white" style={{ animation: "blink-light 1.4s infinite" }} />
            Open to missions
          </motion.span>

          <h1 className="sr-only">Nischal KC — Engineer, Explorer, Builder</h1>
          <div aria-hidden="true" className="leading-[0.95]" style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>
            {WORDS.map((w, i) => (
              <motion.div
                key={w.text}
                initial={{ opacity: 0, scale: 0.3, rotate: i % 2 ? 8 : -8, y: 24 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.25 + i * 0.22 }}
                className="relative display-outline"
                style={{ fontSize: "clamp(44px, 9vw, 88px)", color: w.color }}
              >
                {w.text}
                {i === 2 && !reduced && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.4, 1.15, 1.3] }}
                    transition={{ delay: 0.95, duration: 0.7 }}
                    className="absolute -right-12 top-0 hidden sm:block"
                  >
                    <ImpactLines size={64} color="var(--yellow)" />
                  </motion.span>
                )}
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.5 }}
            className="mt-5 text-base md:text-lg font-bold"
            style={{ color: "var(--text)", fontFamily: "var(--font-ui)" }}
          >
            {profile.name} · {profile.roles.join(" · ")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-3 text-sm md:text-base max-w-md leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.5 }}
            className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <CartoonButton onClick={explore} color="var(--cyan)">🪐 Explore My Universe</CartoonButton>
            <CartoonButton onClick={toProjects} color="var(--pink)">🛰️ View My Projects</CartoonButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.55 }}
            className="mt-8 flex gap-3 justify-center lg:justify-start"
          >
            {socials.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -4, rotate: -6, scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{ background: "var(--panel)", border: "3px solid var(--ink)", boxShadow: "3px 3px 0 var(--shadow)", color: "var(--text)" }}
              >
                <Icon size={17} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ---------- right: launch station scene ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.6 }}
          className="relative shrink-0 hidden sm:block"
          style={{ width: 340, height: 360 }}
          aria-hidden="true"
        >
          {/* big ringed planet */}
          <div className="absolute -top-6 -right-4 anim-wobble">
            <CartoonPlanet kind="ai" size={170} ring />
          </div>
          {/* small moon */}
          <div className="absolute top-24 -left-8 anim-bob">
            <CartoonPlanet kind="lab" size={72} />
          </div>

          {/* launch platform panel */}
          <div className="comic-panel absolute bottom-0 left-1/2 -translate-x-1/2 w-[290px] p-5" style={{ borderTopColor: "var(--cyan)" }}>
            <p className="ui-label text-[10px] mb-3 flex items-center gap-2" style={{ color: "var(--muted)" }}>
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--green)", animation: "blink-light 1.2s infinite" }} />
              Launch Station · KTM-01
            </p>
            {/* destination map */}
            <svg viewBox="0 0 240 70" className="w-full" aria-hidden="true">
              <path d="M12 56 C60 12, 120 66, 175 26 S 226 40, 228 22" fill="none" stroke="var(--line)" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" style={{ animation: "dash-travel 2.4s linear infinite" }} />
              <circle cx="12" cy="56" r="7" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="3" />
              <circle cx="120" cy="42" r="5" fill="var(--pink)" stroke="var(--ink)" strokeWidth="3" />
              <circle cx="228" cy="22" r="7" fill="var(--cyan)" stroke="var(--ink)" strokeWidth="3" />
              <text x="20" y="48" fontSize="9" fill="var(--muted)" fontFamily="var(--font-ui)">you are here</text>
            </svg>
            {/* control panel lights */}
            <div className="flex gap-2 mt-3">
              {["var(--pink)", "var(--yellow)", "var(--green)", "var(--cyan)", "var(--purple)"].map((c, i) => (
                <span key={c} className="w-3.5 h-3.5 rounded-full" style={{ background: c, border: "2.5px solid var(--ink)", animation: `blink-light ${1 + i * 0.35}s infinite` }} />
              ))}
            </div>
          </div>

          {/* robot mechanic */}
          <div className="absolute bottom-2 -left-10 anim-bob" style={{ animationDelay: "0.8s" }}>
            <RobotSVG size={68} />
          </div>

          {/* floating code symbols */}
          {CODE_BITS.map((c, i) => (
            <motion.span
              key={c}
              className="absolute font-bold text-sm"
              style={{
                fontFamily: "var(--font-ui)",
                color: ["var(--cyan)", "var(--pink)", "var(--yellow)", "var(--green)", "var(--purple)", "var(--blue)"][i],
                left: `${(i * 53) % 90}%`,
                top: `${(i * 31) % 60}%`,
                textShadow: "2px 2px 0 var(--shadow)",
              }}
              animate={reduced ? {} : { y: [0, -12, 0], rotate: [0, i % 2 ? 8 : -8, 0] }}
              transition={{ duration: 3.4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {c}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span className="ui-label text-[10px]" style={{ color: "var(--muted)" }}>scroll to fly</span>
        <motion.span animate={reduced ? {} : { y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }} style={{ color: "var(--cyan)" }}>▼</motion.span>
      </motion.div>
    </header>
  );
});
Hero.displayName = "Hero";

export default Hero;
