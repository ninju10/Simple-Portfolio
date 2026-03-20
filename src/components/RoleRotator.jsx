import { useState, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = ["Software Developer","Frontend Developer","Backend Developer","CS Student","Creative Thinker"];

export const RoleRotator = memo(() => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex(p => (p + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="overflow-hidden flex items-center" style={{ height: "clamp(36px,8vw,52px)" }}>
      <AnimatePresence mode="wait">
        <motion.p key={roles[index]}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold text-foreground tracking-tight"
          style={{ fontSize: "clamp(20px,6vw,40px)" }}>
          {roles[index]}<span className="text-primary">.</span>
        </motion.p>
      </AnimatePresence>
    </div>
  );
});
RoleRotator.displayName = "RoleRotator";
