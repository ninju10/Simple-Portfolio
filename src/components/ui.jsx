import { memo } from "react";
import { motion } from "framer-motion";
import { useSfx } from "../context/SoundContext";

const spring = { type: "spring", stiffness: 420, damping: 17 };

/* ---------------- CartoonButton ---------------- */
export const CartoonButton = ({ children, onClick, href, color = "var(--cyan)", textColor = "var(--ink)", ariaLabel, className = "" }) => {
  const { play } = useSfx();
  const Comp = href ? motion.a : motion.button;
  const extra = href ? { href, target: href.startsWith("#") ? undefined : "_blank", rel: "noopener noreferrer" } : { type: "button" };
  return (
    <Comp
      {...extra}
      aria-label={ariaLabel}
      onClick={(e) => { play("click"); onClick?.(e); }}
      whileHover={{ scale: 1.06, rotate: -1.2, y: -2 }}
      whileTap={{ scale: 0.93, rotate: 1 }}
      transition={spring}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-extrabold text-sm cursor-pointer select-none ${className}`}
      style={{
        background: color,
        color: textColor,
        border: "3px solid var(--ink)",
        boxShadow: "4px 4px 0 var(--shadow)",
        fontFamily: "var(--font-display)",
        letterSpacing: "0.02em",
        textDecoration: "none",
      }}
    >
      {children}
    </Comp>
  );
};

/* ---------------- Panel ---------------- */
export const Panel = memo(({ children, accent = "var(--purple)", className = "", tilt = 0, as: Tag = "div", ...rest }) => (
  <Tag
    className={`comic-panel ${className}`}
    style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined, borderTop: `6px solid ${accent}`, ...rest.style }}
    {...rest}
  >
    {children}
  </Tag>
));
Panel.displayName = "Panel";

/* ---------------- SectionHeading ---------------- */
export const SectionHeading = memo(({ eyebrow, title, sub, color = "var(--cyan)" }) => (
  <div className="text-center mb-12 md:mb-16 relative z-10">
    <motion.span
      initial={{ opacity: 0, y: 14, rotate: -4 }}
      whileInView={{ opacity: 1, y: 0, rotate: -2 }}
      viewport={{ once: true }}
      transition={spring}
      className="comic-chip mb-5"
      style={{ background: color, color: "var(--ink)" }}
    >
      {eyebrow}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ ...spring, delay: 0.08 }}
      className="display-outline text-3xl md:text-5xl font-extrabold tracking-tight"
      style={{ color: "var(--text)" }}
    >
      {title}
    </motion.h2>
    {sub && <p className="mt-4 text-sm md:text-base max-w-xl mx-auto" style={{ color: "var(--muted)" }}>{sub}</p>}
  </div>
));
SectionHeading.displayName = "SectionHeading";

/* ---------------- SpeechBubble ---------------- */
export const SpeechBubble = memo(({ children, className = "", tailSide = "bottom" }) => (
  <div
    className={`relative px-4 py-2.5 text-sm font-bold ${className}`}
    style={{
      background: "#fff",
      color: "var(--ink)",
      border: "3px solid var(--ink)",
      borderRadius: 18,
      boxShadow: "3px 3px 0 var(--shadow)",
      fontFamily: "var(--font-display)",
    }}
  >
    {children}
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        width: 14,
        height: 14,
        background: "#fff",
        border: "3px solid var(--ink)",
        borderTop: "none",
        borderLeft: "none",
        transform: "rotate(45deg)",
        ...(tailSide === "bottom"
          ? { bottom: -9, left: 26 }
          : { left: -9, top: 18, transform: "rotate(135deg)" }),
      }}
    />
  </div>
));
SpeechBubble.displayName = "SpeechBubble";

/* ---------------- Skill level chip ---------------- */
const levelColors = {
  "Core Skill": "var(--yellow)",
  "Building With": "var(--cyan)",
  Comfortable: "var(--green)",
  Learning: "var(--pink)",
  Exploring: "var(--purple)",
};

export const LevelChip = memo(({ level }) => (
  <span
    className="text-[10px] font-extrabold px-2 py-0.5 rounded-full ui-label"
    style={{ background: levelColors[level] || "var(--cyan)", color: "var(--ink)", border: "2px solid var(--ink)" }}
  >
    {level}
  </span>
));
LevelChip.displayName = "LevelChip";
