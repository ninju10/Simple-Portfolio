import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShipSVG } from "./art";
import { SpeechBubble, CartoonButton } from "./ui";
import { useReducedMotionPref } from "../hooks";
import { useSfx } from "../context/SoundContext";
import { profile } from "../data/profile";

const KEY = "nkc-intro-seen";

/* Short skippable opening: stars blink, a tiny ship tumbles in from the left,
   stabilises with a bounce, Nischal asks "Ready to explore?" and a Launch
   button warps you into the site. Seen once per session. */
const IntroScene = () => {
  const reduced = useReducedMotionPref();
  const { play } = useSfx();
  const [show, setShow] = useState(() => {
    try { return sessionStorage.getItem(KEY) !== "1"; } catch { return true; }
  });
  const [stage, setStage] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0
  ); // 0 arriving · 1 ready · 2 launching
  const [dots] = useState(() =>
    Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      d: Math.random() * 2 + 1,
      s: Math.random() * 2.2 + 1,
    }))
  );

  useEffect(() => {
    if (!show || reduced) return;
    const t = setTimeout(() => setStage(1), 2100);
    return () => clearTimeout(t);
  }, [show, reduced]);

  const finish = () => {
    try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ }
    setShow(false);
  };

  const launch = () => {
    play("launch");
    if (reduced) return finish();
    setStage(2);
    setTimeout(finish, 900);
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="intro"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
        style={{ zIndex: 100, background: "linear-gradient(175deg, #070a1c, #150d30)" }}
        role="dialog"
        aria-label="Animated introduction"
      >
        {/* blinking stars */}
        {dots.map((s, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.s,
              height: s.s,
              borderRadius: "50%",
              background: "#fff",
              animation: reduced ? "none" : `twinkle ${s.d}s ease-in-out infinite`,
            }}
          />
        ))}

        {/* the ship */}
        <motion.div
          initial={reduced ? { x: 0, rotate: 0 } : { x: "-60vw", rotate: -260, y: -40 }}
          animate={
            stage === 2
              ? { scale: 14, x: 0, rotate: 0, opacity: 0, transition: { duration: 0.85, ease: [0.6, 0, 0.8, 1] } }
              : { x: 0, y: 0, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 60, damping: 9, duration: 1.8 } }
          }
          className="relative"
        >
          <motion.div animate={stage < 2 && !reduced ? { y: [0, -10, 0] } : {}} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
            <ShipSVG size={190} photo={profile.photo} flame={stage === 2 ? 2.2 : 0.8} blink={!reduced} />
          </motion.div>
          <AnimatePresence>
            {stage === 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap"
              >
                <SpeechBubble>Ready to explore?</SpeechBubble>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {stage === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
              className="mt-14"
            >
              <CartoonButton onClick={launch} color="var(--yellow)">
                🚀 Launch Portfolio
              </CartoonButton>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={finish}
          className="absolute bottom-6 right-6 text-xs ui-label underline underline-offset-4 cursor-pointer"
          style={{ color: "var(--muted)", background: "none", border: "none" }}
        >
          Skip intro →
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default IntroScene;
