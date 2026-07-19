import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Volume2, VolumeX } from "lucide-react";
import { useSfx } from "../context/SoundContext";

const btnStyle = {
  width: 44,
  height: 44,
  borderRadius: 16,
  border: "3px solid var(--ink)",
  boxShadow: "3px 3px 0 var(--shadow)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

/* Theme (Deep Space ↔ Dawn Station) + sound toggles. Sound is OFF by
   default and never autoplays. */
const ControlCluster = () => {
  const { enabled, setEnabled, play } = useSfx();
  const [light, setLight] = useState(() => {
    try { return localStorage.getItem("nkc-theme") === "light"; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    try { localStorage.setItem("nkc-theme", light ? "light" : "dark"); } catch { /* fine */ }
  }, [light]);

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col gap-3">
      <motion.button
        onClick={() => setLight((l) => !l)}
        whileHover={{ scale: 1.12, rotate: -8 }}
        whileTap={{ scale: 0.88 }}
        style={{ ...btnStyle, background: light ? "var(--purple)" : "var(--yellow)", color: light ? "#fff" : "var(--ink)" }}
        aria-label={light ? "Switch to Deep Space (dark) theme" : "Switch to Dawn Station (light) theme"}
        aria-pressed={light}
        title={light ? "Deep Space theme" : "Dawn Station theme"}
      >
        {light ? <Moon size={19} /> : <Sun size={19} />}
      </motion.button>
      <motion.button
        onClick={() => { const next = !enabled; setEnabled(next); if (next) setTimeout(() => play("select"), 50); }}
        whileHover={{ scale: 1.12, rotate: 8 }}
        whileTap={{ scale: 0.88 }}
        style={{ ...btnStyle, background: enabled ? "var(--green)" : "var(--panel)", color: enabled ? "var(--ink)" : "var(--muted)" }}
        aria-label={enabled ? "Turn cartoon sound effects off" : "Turn cartoon sound effects on"}
        aria-pressed={enabled}
        title={enabled ? "Sound on" : "Sound off"}
      >
        {enabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
      </motion.button>
    </div>
  );
};

export default ControlCluster;
