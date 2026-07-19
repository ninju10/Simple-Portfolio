import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";
import { SectionHeading, Panel, CartoonButton, SpeechBubble } from "./ui";
import { SleepyMoonSVG } from "./art";
import { profile, socials } from "../data/profile";
import { useReducedMotionPref } from "../hooks";
import { useSfx } from "../context/SoundContext";

/* Mini rocket used in the launch animation */
const MiniRocket = ({ size = 60 }) => (
  <svg viewBox="0 0 60 100" width={size} height={size * 1.66} aria-hidden="true">
    <path d="M30 4 C44 20 46 44 44 66 L16 66 C14 44 16 20 30 4 Z" fill="#E9EDFF" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="30" cy="32" r="8" fill="var(--cyan)" stroke="var(--ink)" strokeWidth="3.5" />
    <path d="M16 52 L4 74 L18 66 Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M44 52 L56 74 L42 66 Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M20 66 L30 92 L40 66 Z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M25 66 L30 82 L35 66 Z" fill="var(--yellow)" />
  </svg>
);

/* CONTACT // SEND A TRANSMISSION
   Honest by design: there is no backend attached. Submitting validates the
   form, plays the launch sequence, then opens the visitor's own email app
   with the message pre-filled via a mailto link. */
const Contact = memo(() => {
  const reduced = useReducedMotionPref();
  const { play } = useSfx();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("idle"); // idle | launching | sent

  const change = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Every pilot needs a name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "That frequency doesn't look like an email.";
    if (form.message.trim().length < 5) er.message = "Give the transmission a little more signal.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    play("send");
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Transmission from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
    const finish = () => {
      setPhase("sent");
      window.location.href = mailto;
    };
    if (reduced) return finish();
    setPhase("launching");
    setTimeout(finish, 1500);
  };

  const inputStyle = (bad) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: 16,
    background: "var(--panel-2)",
    color: "var(--text)",
    border: `3px solid ${bad ? "var(--pink)" : "var(--ink)"}`,
    boxShadow: "3px 3px 0 var(--shadow)",
    fontFamily: "var(--font-body)",
    fontSize: 14,
    outline: "none",
  });

  return (
    <section id="contact" className="relative z-10 py-20 md:py-28 px-5 sm:px-8 md:px-16 max-w-5xl mx-auto" aria-label="Contact">
      <div className="absolute right-2 top-10 anim-bob-slow hidden md:block" aria-hidden="true">
        <SleepyMoonSVG size={64} />
      </div>

      <SectionHeading
        eyebrow="CONTACT // SEND A TRANSMISSION"
        title="Deep-space comms"
        sub="No backend hooked up here — launching a transmission opens your own email app with the message pre-filled."
        color="var(--purple)"
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
        {/* -------- station info -------- */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          <Panel accent="var(--cyan)" className="p-6" tilt={-0.7}>
            <p className="ui-label text-[10px] mb-4 flex items-center gap-2" style={{ color: "var(--muted)" }}>
              <span className="w-2 h-2 rounded-full" style={{ background: "var(--green)", animation: reduced ? "none" : "blink-light 1.3s infinite" }} />
              Station online
            </p>
            {[
              { Icon: Mail, label: "Frequency", value: profile.email, href: `mailto:${profile.email}` },
              { Icon: MapPin, label: "Home base", value: profile.location },
            ].map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-3 py-2.5">
                <span className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "var(--cyan)", border: "3px solid var(--ink)" }}>
                  <Icon size={16} style={{ color: "var(--ink)" }} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] ui-label" style={{ color: "var(--muted)" }}>{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-bold break-all" style={{ color: "var(--text)" }}>{value}</a>
                  ) : (
                    <p className="text-sm font-bold" style={{ color: "var(--text)" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}
            <p className="text-[10px] ui-label mt-4 mb-2.5" style={{ color: "var(--muted)" }}>Other channels</p>
            <div className="flex gap-2.5 flex-wrap">
              {socials.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, rotate: 5, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "var(--panel-2)", border: "3px solid var(--ink)", boxShadow: "2.5px 2.5px 0 var(--shadow)", color: "var(--text)" }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </Panel>
        </motion.div>

        {/* -------- transmission console -------- */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.08 }}
        >
          <Panel accent="var(--purple)" className="p-6 md:p-7 relative overflow-hidden" tilt={0.5}>
            <AnimatePresence mode="wait">
              {phase === "launching" ? (
                <motion.div key="launch" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="py-14 flex flex-col items-center" role="status" aria-live="polite">
                  {/* capsule → rocket → away */}
                  <motion.div
                    initial={{ y: 40, scale: 0.6 }}
                    animate={{ y: [-0, -10, -220], scale: [0.8, 1, 1], transition: { duration: 1.4, times: [0, 0.35, 1], ease: [0.5, 0, 0.9, 0.4] } }}
                  >
                    <MiniRocket />
                  </motion.div>
                  <motion.div initial={{ opacity: 1 }} animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 0.5, repeat: 3 }}
                    className="mt-2 text-2xl" aria-hidden="true">💫</motion.div>
                  <p className="mt-3 text-sm font-bold" style={{ color: "var(--muted)" }}>Encoding message into an energy capsule…</p>
                </motion.div>
              ) : phase === "sent" ? (
                <motion.div key="sent" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="py-12 text-center" role="status" aria-live="polite">
                  <div className="text-5xl mb-3" aria-hidden="true">📡</div>
                  <h3 className="text-2xl font-extrabold display-outline mb-2" style={{ color: "var(--green)" }}>
                    Transmission sent successfully!
                  </h3>
                  <p className="text-sm max-w-sm mx-auto" style={{ color: "var(--muted)" }}>
                    Your email app should be open with the message ready — just hit send there. If it didn't open, write to{" "}
                    <a href={`mailto:${profile.email}`} className="font-bold underline" style={{ color: "var(--cyan)" }}>{profile.email}</a>.
                  </p>
                  <div className="mt-6">
                    <CartoonButton onClick={() => { setPhase("idle"); setForm({ name: "", email: "", message: "" }); }} color="var(--yellow)">
                      Compose another
                    </CartoonButton>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={submit} noValidate>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="c-name" className="block ui-label text-[10px] font-bold mb-2" style={{ color: "var(--muted)" }}>Pilot name</label>
                      <input id="c-name" name="name" type="text" autoComplete="name" value={form.name} onChange={change}
                        placeholder="Your name" style={inputStyle(errors.name)}
                        aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-err" : undefined} />
                      {errors.name && <p id="c-name-err" className="text-xs font-bold mt-1.5" style={{ color: "var(--pink)" }}>{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block ui-label text-[10px] font-bold mb-2" style={{ color: "var(--muted)" }}>Return frequency (email)</label>
                      <input id="c-email" name="email" type="email" autoComplete="email" value={form.email} onChange={change}
                        placeholder="you@example.com" style={inputStyle(errors.email)}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? "c-email-err" : undefined} />
                      {errors.email && <p id="c-email-err" className="text-xs font-bold mt-1.5" style={{ color: "var(--pink)" }}>{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-msg" className="block ui-label text-[10px] font-bold mb-2" style={{ color: "var(--muted)" }}>Transmission</label>
                      <textarea id="c-msg" name="message" rows={5} value={form.message} onChange={change}
                        placeholder="Tell me about your idea, project or mission…" style={{ ...inputStyle(errors.message), resize: "vertical" }}
                        aria-invalid={!!errors.message} aria-describedby={errors.message ? "c-msg-err" : undefined} />
                      {errors.message && <p id="c-msg-err" className="text-xs font-bold mt-1.5" style={{ color: "var(--pink)" }}>{errors.message}</p>}
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03, rotate: -0.6 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3.5 rounded-full font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                      style={{ background: "var(--purple)", color: "#fff", border: "3px solid var(--ink)", boxShadow: "4px 4px 0 var(--shadow)", fontFamily: "var(--font-display)" }}
                    >
                      <Send size={15} /> Launch transmission
                    </motion.button>
                    <p className="text-[11px] text-center" style={{ color: "var(--muted)" }}>
                      This console opens your email app — nothing is stored on this site.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Panel>
        </motion.div>
      </div>
    </section>
  );
});
Contact.displayName = "Contact";

export default Contact;
