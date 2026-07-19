import { memo, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading, Panel, LevelChip } from "./ui";
import { CartoonPlanet } from "./art";
import { skillSystems } from "../data/profile";
import { useSfx } from "../context/SoundContext";

const KIND_BY_CATEGORY = {
  "Programming Languages": "sun",
  Frontend: "web",
  Backend: "network",
  Databases: "lab",
  Tools: "tech",
  "DevOps & Cloud": "fork",
  "Currently Learning": "ai",
};

/* Each skill category is a small planetary system: a cel-shaded planet
   plus its moons (the technologies), connected by dotted constellation
   lines. Hovering a moon makes it bounce and pop a level label —
   no fake percentages anywhere. */
const Skills = memo(() => {
  const { play } = useSfx();
  const [hovered, setHovered] = useState(null);

  return (
    <section id="skills" className="relative z-10 py-20 md:py-28 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto" aria-label="Skills">
      <SectionHeading
        eyebrow="SKILLS // STAR SYSTEMS"
        title="Charted technologies"
        sub="Every system mapped honestly — labels, not made-up percentages."
        color="var(--green)"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillSystems.map((sys, si) => (
          <motion.div
            key={sys.category}
            initial={{ opacity: 0, y: 34, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: (si % 3) * 0.08 }}
          >
            <Panel accent={sys.color} className="p-5 h-full" tilt={si % 2 ? 0.5 : -0.5}>
              <div className="flex items-center gap-3 mb-4">
                <motion.div whileHover={{ rotate: 14, scale: 1.08 }} transition={{ type: "spring", stiffness: 300, damping: 12 }}>
                  <CartoonPlanet kind={KIND_BY_CATEGORY[sys.category]} size={62} ring={si % 3 === 0} />
                </motion.div>
                <h3 className="font-extrabold text-base leading-tight" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
                  {sys.category}
                </h3>
              </div>

              {/* constellation line connecting the moons */}
              <ul className="relative space-y-2.5" role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <span
                  aria-hidden="true"
                  className="absolute left-[13px] top-3 bottom-3 w-0"
                  style={{ borderLeft: `3px dotted ${sys.color}`, opacity: 0.55 }}
                />
                {sys.items.map((item) => {
                  const key = `${sys.category}-${item.name}`;
                  const active = hovered === key;
                  return (
                    <li key={item.name}>
                      <motion.button
                        type="button"
                        onMouseEnter={() => { setHovered(key); play("click"); }}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(key)}
                        onBlur={() => setHovered(null)}
                        animate={active ? { y: [-1, -6, 0], scale: 1.03 } : { scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 12 }}
                        className="relative flex w-full items-center gap-3 px-2 py-1.5 rounded-2xl text-left cursor-pointer"
                        style={{ background: active ? "var(--panel-2)" : "transparent", border: "2.5px solid transparent", borderColor: active ? "var(--ink)" : "transparent" }}
                        aria-label={`${item.name}: ${item.level}`}
                      >
                        <span
                          className="w-[22px] h-[22px] rounded-full shrink-0 relative z-10"
                          style={{ background: sys.color, border: "3px solid var(--ink)", boxShadow: active ? `0 0 12px ${sys.color}` : "2px 2px 0 var(--shadow)" }}
                        />
                        <span className="font-bold text-sm flex-1" style={{ color: "var(--text)" }}>{item.name}</span>
                        <LevelChip level={item.level} />
                        {/* little sparkle burst on hover */}
                        {active && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.4 }}
                            animate={{ opacity: [0, 1, 0], scale: [0.4, 1.3] }}
                            transition={{ duration: 0.5 }}
                            className="absolute left-1 top-0 text-xs"
                            aria-hidden="true"
                          >
                            ✨
                          </motion.span>
                        )}
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          </motion.div>
        ))}
      </div>
    </section>
  );
});
Skills.displayName = "Skills";

export default Skills;
