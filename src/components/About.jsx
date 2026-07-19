import { memo } from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Compass, Sparkles, BadgeCheck, Github } from "lucide-react";
import { SectionHeading, Panel, SpeechBubble } from "./ui";
import { RobotSVG } from "./art";
import { profile } from "../data/profile";
import { useReducedMotionPref } from "../hooks";

const facts = [
  { Icon: MapPin, label: "Location", value: profile.location, color: "var(--pink)" },
  { Icon: GraduationCap, label: "Education", value: profile.education, color: "var(--cyan)" },
  { Icon: Sparkles, label: "Interests", value: profile.interests.join(" · "), color: "var(--yellow)" },
  { Icon: Compass, label: "Currently learning", value: profile.learning.join(" · "), color: "var(--green)" },
];

const ORBIT_ICONS = ["⚛️", "🐍", "☁️", "🛰️"];

/* About — an astronaut ID verification station. */
const About = memo(() => {
  const reduced = useReducedMotionPref();
  return (
    <section id="about" className="relative z-10 py-20 md:py-28 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto" aria-label="About Nischal">
      <SectionHeading eyebrow="ABOUT // ASTRONAUT PROFILE" title="Meet the pilot" color="var(--cyan)" />

      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 items-start">
        {/* -------- ID card -------- */}
        <motion.div
          initial={{ opacity: 0, y: 34, rotate: -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 140, damping: 15 }}
          className={reduced ? "" : "anim-bob-slow"}
          style={{ animationDuration: "9s" }}
        >
          <Panel accent="var(--cyan)" className="p-6 mx-auto max-w-[340px]">
            <div className="flex items-center justify-between mb-4">
              <span className="ui-label text-[10px] font-bold" style={{ color: "var(--muted)" }}>Crew ID · NKC-2026</span>
              <span className="flex gap-1.5" aria-hidden="true">
                {["var(--pink)", "var(--yellow)", "var(--green)"].map((c) => (
                  <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, border: "2px solid var(--ink)" }} />
                ))}
              </span>
            </div>

            {/* portrait with scanline + orbiting icons */}
            <div className="relative mx-auto w-44 h-44">
              <div className="relative w-full h-full rounded-full overflow-hidden" style={{ border: "4px solid var(--ink)", boxShadow: "5px 5px 0 var(--shadow)" }}>
                <img src={profile.aboutPhoto} alt={`Portrait of ${profile.name}`} className="w-full h-full object-cover" loading="lazy" />
                {!reduced && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0"
                    style={{ height: 10, top: 0, background: "linear-gradient(to bottom, transparent, var(--cyan), transparent)", opacity: 0.8, animation: "scanline 3.4s linear infinite" }}
                  />
                )}
              </div>
              {!reduced && (
                <div className="absolute inset-[-26px]" style={{ animation: "spin-slow 22s linear infinite" }} aria-hidden="true">
                  {ORBIT_ICONS.map((e, i) => {
                    const a = (i / ORBIT_ICONS.length) * Math.PI * 2;
                    return (
                      <span key={e} className="absolute text-lg" style={{ left: `calc(50% + ${Math.cos(a) * 110}px - 12px)`, top: `calc(50% + ${Math.sin(a) * 110}px - 12px)` }}>
                        {e}
                      </span>
                    );
                  })}
                </div>
              )}
              {/* verified stamp */}
              <motion.div
                initial={{ opacity: 0, scale: 2.4, rotate: -30 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -14 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 11, delay: 0.5 }}
                className="absolute -bottom-3 -right-4 comic-chip"
                style={{ background: "var(--green)", color: "var(--ink)" }}
              >
                <BadgeCheck size={13} /> Verified
              </motion.div>
            </div>

            <h3 className="text-center mt-6 text-2xl font-extrabold display-outline" style={{ color: "var(--yellow)" }}>{profile.name}</h3>
            <p className="text-center text-xs mt-1 ui-label" style={{ color: "var(--muted)" }}>{profile.roles[0]}</p>

            <motion.a
              href={`https://github.com/${profile.githubUser}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, rotate: 1 }}
              className="mt-5 flex items-center justify-center gap-2 py-2.5 rounded-full font-extrabold text-sm"
              style={{ background: "var(--purple)", color: "#fff", border: "3px solid var(--ink)", boxShadow: "3px 3px 0 var(--shadow)", fontFamily: "var(--font-display)", textDecoration: "none" }}
            >
              <Github size={15} /> github.com/{profile.githubUser}
            </motion.a>
          </Panel>
        </motion.div>

        {/* -------- profile readout -------- */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-4 mb-6"
          >
            <div className="shrink-0 anim-bob hidden sm:block"><RobotSVG size={58} /></div>
            <SpeechBubble tailSide="left" className="mt-3">
              Identity confirmed! Here's the pilot's file. 📁
            </SpeechBubble>
          </motion.div>

          <p className="text-sm md:text-base leading-relaxed mb-7 max-w-xl" style={{ color: "var(--text)" }}>
            I'm a computer engineering student from Kathmandu who turned curiosity about the web into a habit of building —
            from hand-written HTML pages to React apps, Python notebooks and machine-learning experiments. I like code that
            feels alive on screen and honest under the hood. Right now I'm charting a course toward cloud, DevOps and
            deeper full-stack work. <span className="font-bold" style={{ color: "var(--cyan)" }}>{profile.direction}.</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facts.map(({ Icon, label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 22, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.08 }}
              >
                <Panel accent={color} className="p-4 h-full" tilt={i % 2 ? 0.6 : -0.6}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: color, border: "2.5px solid var(--ink)" }}>
                      <Icon size={15} style={{ color: "var(--ink)" }} />
                    </span>
                    <span className="ui-label text-[10px] font-bold" style={{ color: "var(--muted)" }}>{label}</span>
                  </div>
                  <p className="text-sm font-bold" style={{ color: "var(--text)" }}>{value}</p>
                </Panel>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
About.displayName = "About";

export default About;
