import { memo } from "react";
import { motion, useSpring, useTransform, useScroll } from "framer-motion";
import { ShipSVG } from "./art";
import { useIsMobile, useReducedMotionPref, useScrollState } from "../hooks";
import { profile } from "../data/profile";

/* The companion spaceship. Desktop: rides the right edge of the viewport,
   travelling top→bottom with page progress, tilting with scroll velocity and
   flaring its engines while you move. Mobile / reduced motion: a small static
   progress marker on a thin track so it never distracts or covers content. */
const Spaceship = memo(() => {
  const isMobile = useIsMobile();
  const reduced = useReducedMotionPref();
  const { velocity } = useScrollState();
  const { scrollYProgress } = useScroll();

  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 16, mass: 0.6 });
  const top = useTransform(smooth, [0, 1], ["12vh", "78vh"]);
  const progress = reduced ? scrollYProgress : smooth;
  const markerLeft = useTransform(progress, [0, 1], ["0%", "94%"]);
  const speed = Math.min(Math.abs(velocity) / 22, 1);

  if (isMobile || reduced) {
    return (
      <div className="fixed left-0 top-0 w-full pointer-events-none" style={{ zIndex: 60 }} aria-hidden="true">
        <div style={{ height: 5, background: "var(--line)" }}>
          <motion.div
            style={{
              height: "100%",
              scaleX: progress,
              transformOrigin: "left",
              background: "linear-gradient(90deg, var(--cyan), var(--purple), var(--pink))",
            }}
          />
        </div>
        <motion.div style={{ position: "absolute", top: -9, left: markerLeft }}>
          <div style={{ transform: "rotate(0deg)" }}>
            <ShipSVG size={34} photo={profile.photo} flame={0.4} blink={!reduced} />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      className="fixed pointer-events-none hidden md:block"
      style={{ right: 18, top, zIndex: 60 }}
      aria-hidden="true"
    >
      <motion.div
        animate={{
          rotate: 90 + velocity * 0.55,
          scaleY: 1 - speed * 0.12,
          scaleX: 1 + speed * 0.1,
          y: [0, -7, 0],
        }}
        transition={{
          rotate: { type: "spring", stiffness: 120, damping: 12 },
          scaleY: { type: "spring", stiffness: 200, damping: 14 },
          scaleX: { type: "spring", stiffness: 200, damping: 14 },
          y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <ShipSVG size={96} photo={profile.photo} flame={0.5 + speed * 1.6} />
      </motion.div>
    </motion.div>
  );
});
Spaceship.displayName = "Spaceship";

export default Spaceship;
