import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Rocket } from "lucide-react";
import { useActiveSection } from "../hooks";
import { useSfx } from "../context/SoundContext";

const links = [
  { name: "Home", id: "home", color: "var(--yellow)" },
  { name: "Profile", id: "about", color: "var(--cyan)" },
  { name: "Skills", id: "skills", color: "var(--green)" },
  { name: "Journey", id: "journey", color: "var(--blue)" },
  { name: "Projects", id: "projects", color: "var(--pink)" },
  { name: "GitHub", id: "github", color: "var(--orange)" },
  { name: "Contact", id: "contact", color: "var(--purple)" },
];

/* Destination-map navigation: a dotted travel path connects the stops,
   the active stop glows and carries a tiny spaceship icon. Mobile: a
   control-screen panel slides open. */
const Navbar = () => {
  const ids = useMemo(() => links.map((l) => l.id), []);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const { play } = useSfx();

  const go = (id) => {
    play("select");
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop map */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.2 }}
        aria-label="Main navigation"
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] hidden md:block comic-panel"
        style={{ borderRadius: 999, padding: "8px 14px", borderTopWidth: 3 }}
      >
        {/* dotted travel path behind the stops */}
        <svg className="absolute left-8 right-8 top-1/2 -translate-y-1/2 pointer-events-none" height="4" width="calc(100% - 64px)" aria-hidden="true">
          <line x1="0" y1="2" x2="100%" y2="2" stroke="var(--line)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round"
            style={{ animation: "dash-travel 2.2s linear infinite" }} />
        </svg>
        <ul className="relative flex items-center gap-1" role="list">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <motion.button
                  onClick={() => go(l.id)}
                  aria-current={isActive ? "page" : undefined}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  animate={isActive ? { y: [0, -2, 0] } : { y: 0 }}
                  transition={isActive ? { y: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } } : {}}
                  className="relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-extrabold cursor-pointer"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: isActive ? l.color : "transparent",
                    color: isActive ? "var(--ink)" : "var(--muted)",
                    border: isActive ? "2.5px solid var(--ink)" : "2.5px solid transparent",
                    boxShadow: isActive ? `2.5px 2.5px 0 var(--shadow), 0 0 16px ${l.color}` : "none",
                    transition: "background .25s, color .25s, box-shadow .25s",
                  }}
                >
                  {isActive && <Rocket size={13} aria-hidden="true" />}
                  {l.name}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </motion.nav>

      {/* Mobile toggle */}
      <motion.button
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={() => { play("click"); setOpen((o) => !o); }}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        className="fixed top-4 right-4 z-[80] md:hidden comic-panel flex items-center justify-center cursor-pointer"
        style={{ width: 46, height: 46, borderRadius: 16, background: "var(--yellow)", color: "var(--ink)", borderTopWidth: 3 }}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </motion.button>

      {/* Mobile control screen */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            aria-label="Mobile navigation"
            className="fixed top-16 left-4 right-4 z-[75] md:hidden comic-panel p-3"
            style={{ borderTopColor: "var(--cyan)" }}
          >
            <p className="ui-label text-[10px] px-2 pt-1 pb-2 flex items-center gap-2" style={{ color: "var(--muted)" }}>
              <span className="inline-block w-2 h-2 rounded-full" style={{ background: "var(--green)", animation: "blink-light 1.4s infinite" }} />
              Destination map
            </p>
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="flex w-full items-center gap-3 px-3 py-3 rounded-2xl font-extrabold text-sm cursor-pointer"
                style={{
                  fontFamily: "var(--font-display)",
                  background: active === l.id ? l.color : "transparent",
                  color: active === l.id ? "var(--ink)" : "var(--text)",
                  border: active === l.id ? "2.5px solid var(--ink)" : "2.5px solid transparent",
                }}
              >
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: l.color, border: "2px solid var(--ink)" }} />
                {l.name}
                {active === l.id && <Rocket size={14} className="ml-auto" aria-hidden="true" />}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
