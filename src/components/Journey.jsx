import { memo, useRef, useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeading, Panel } from "./ui";
import { CartoonPlanet, ShipSVG } from "./art";
import { journey, profile } from "../data/profile";
import { useIsMobile, useReducedMotionPref } from "../hooks";

const KINDS = ["sun", "web", "lab", "network", "ai", "tech", "fork"];

/* The interstellar timeline. Desktop: milestones alternate along a wavy
   dotted flight path while a little ship rides the curve with your scroll.
   Mobile / reduced motion: a clean stacked timeline. */
const Journey = memo(() => {
  const isMobile = useIsMobile();
  const reduced = useReducedMotionPref();
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const [shipPos, setShipPos] = useState({ x: 0, y: 0, angle: 0 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.7", "end 0.75"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (isMobile || reduced) return;
    const unsub = smooth.on("change", (v) => {
      const path = pathRef.current;
      if (!path) return;
      const len = path.getTotalLength();
      const p = path.getPointAtLength(v * len);
      const ahead = path.getPointAtLength(Math.min(v * len + 2, len));
      const angle = (Math.atan2(ahead.y - p.y, ahead.x - p.x) * 180) / Math.PI;
      setShipPos({ x: p.x, y: p.y, angle });
    });
    return unsub;
  }, [smooth, isMobile, reduced]);

  const rows = journey.length;
  const H = rows * 190;

  return (
    <section id="journey" ref={sectionRef} className="relative z-10 py-20 md:py-28 px-5 sm:px-8 md:px-16 max-w-5xl mx-auto" aria-label="Learning journey">
      <SectionHeading
        eyebrow="JOURNEY // FLIGHT LOG"
        title="The route so far"
        sub="Each stop is backed by a real repository on GitHub — the future one is a destination, not a claim."
        color="var(--blue)"
      />

      <div className="relative">
        {/* flight path + travelling ship (desktop only) */}
        {!isMobile && (
          <svg
            className="absolute left-1/2 -translate-x-1/2 top-0 pointer-events-none hidden md:block"
            width="220"
            height={H}
            viewBox={`0 0 220 ${H}`}
            aria-hidden="true"
            style={{ overflow: "visible" }}
          >
            <path
              ref={pathRef}
              d={`M110 0 ${journey.map((_, i) => `Q ${i % 2 ? 205 : 15} ${i * 190 + 95} 110 ${(i + 1) * 190}`).join(" ")}`}
              fill="none"
              stroke="var(--line)"
              strokeWidth="4"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
            {!reduced && (
              <g transform={`translate(${shipPos.x} ${shipPos.y}) rotate(${shipPos.angle}) translate(-30 -21)`}>
                <ShipSVG size={60} photo={profile.photo} flame={0.9} blink={false} />
              </g>
            )}
          </svg>
        )}

        <ol className="relative space-y-10 md:space-y-16" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {journey.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 180, damping: 17 }}
              className={`relative flex items-center gap-5 md:gap-8 ${i % 2 ? "md:flex-row-reverse" : ""}`}
              style={{ minHeight: isMobile ? undefined : 130 }}
            >
              {/* planet + flag */}
              <motion.div
                whileInView={{ scale: [0.7, 1.12, 1] }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, times: [0, 0.7, 1] }}
                className="relative shrink-0"
              >
                <div className={reduced ? "" : "anim-wobble"} style={{ animationDelay: `${i * 0.5}s` }}>
                  <CartoonPlanet kind={KINDS[i % KINDS.length]} size={isMobile ? 74 : 104} ring={i % 3 === 1} />
                </div>
                {/* cartoon flag */}
                <motion.svg
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 320, damping: 12, delay: 0.35 }}
                  viewBox="0 0 40 46"
                  width={isMobile ? 26 : 34}
                  className="absolute -top-2 right-1"
                  aria-hidden="true"
                >
                  <line x1="8" y1="4" x2="8" y2="44" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
                  <path d="M10 6 L36 12 L10 20 Z" fill={m.color} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
                </motion.svg>
              </motion.div>

              {/* milestone card */}
              <Panel accent={m.color} className="p-5 flex-1 max-w-md" tilt={i % 2 ? 0.7 : -0.7}>
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="comic-chip" style={{ background: m.color, color: "var(--ink)", fontSize: 10, padding: "3px 10px" }}>{m.year}</span>
                  {m.goal && (
                    <span className="comic-chip" style={{ background: "var(--panel-2)", color: "var(--text)", fontSize: 10, padding: "3px 10px" }}>
                      goal 🎯
                    </span>
                  )}
                </div>
                <h3 className="font-extrabold text-lg mb-1" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>{m.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{m.blurb}</p>
                {m.proof.length > 0 && (
                  <p className="mt-2.5 text-[11px] ui-label" style={{ color: "var(--muted)" }}>
                    log:{" "}
                    {m.proof.map((repo, j) => (
                      <a
                        key={repo}
                        href={`https://github.com/${profile.githubUser}/${repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 font-bold"
                        style={{ color: m.color }}
                      >
                        {repo}{j < m.proof.length - 1 ? ", " : ""}
                      </a>
                    ))}
                  </p>
                )}
              </Panel>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
});
Journey.displayName = "Journey";

export default Journey;
