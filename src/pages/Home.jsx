import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Instagram, ArrowDown, Sparkles } from "lucide-react";

import { ThemeToggle }    from "../components/ThemeToggle";
import StarBackground     from "../components/StarBackground";
import Navbar             from "../components/Navbar";
import Meteors            from "../components/Meteors";
import { RoleRotator }    from "../components/RoleRotator";
import { Skills }         from "../components/Skills";
import { Contact }        from "../components/Contact";
import { ProjectCard }    from "../components/ProjectCard";
import { ScrollProgress } from "../components/ScrollProgress";
import { StatsCounter }   from "../components/StatsCounter";
import { projects }       from "../lib/projects";

/* Shared gradient used across the page */
const G     = "linear-gradient(135deg, var(--cyan), hsl(var(--primary)))";
const GText = { background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };

/* Framer Motion fade presets */
const fadeUp    = (d=0) => ({ initial:{opacity:0,y:32},  animate:{opacity:1,y:0},  transition:{duration:.65,delay:d,ease:[.22,1,.36,1]} });
const fadeRight = (d=0) => ({ initial:{opacity:0,x:32},  whileInView:{opacity:1,x:0}, viewport:{once:true}, transition:{duration:.65,delay:d,ease:[.22,1,.36,1]} });
const fadeInUp  = (d=0) => ({ initial:{opacity:0,y:24},  whileInView:{opacity:1,y:0}, viewport:{once:true}, transition:{duration:.6, delay:d,ease:[.22,1,.36,1]} });

const socials = [
  { Icon: Github,    href:"https://github.com/ninju10",         label:"GitHub"    },
  { Icon: Linkedin,  href:"https://linkedin.com/in/nischalkc",  label:"LinkedIn"  },
  { Icon: Facebook,  href:"https://facebook.com/nischalkc",     label:"Facebook"  },
  { Icon: Instagram, href:"https://instagram.com/nischal_kc10", label:"Instagram" },
];

/* Reusable section heading with gradient accent underline */
const SectionHeading = memo(({ tag, title, highlight, sub }) => (
  <motion.div {...fadeInUp(0)} className="text-center mb-12 md:mb-16">
    <span className="inline-block text-xs font-bold tracking-[0.45em] uppercase text-primary mb-4
                     px-4 py-1.5 rounded-full border border-primary/25 bg-primary/10">
      {tag}
    </span>
    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
      {title} {highlight && <span style={GText}>{highlight}</span>}
    </h2>
    <div className="h-[2px] w-14 mx-auto mt-3 rounded-full" style={{ background: G }} />
    {sub && <p className="text-muted-foreground mt-4 text-base md:text-lg">{sub}</p>}
  </motion.div>
));
SectionHeading.displayName = "SectionHeading";

/* Primary gradient CTA button — works as button or anchor */
const BtnGalaxy = ({ onClick, href, children }) => {
  const cls   = "px-6 py-3 rounded-full font-semibold text-white text-sm inline-flex items-center gap-2";
  const style = { background: G, transition: "box-shadow .3s, transform .2s" };
  const enter = e => { e.currentTarget.style.boxShadow = "0 0 28px var(--cyan-glow)"; e.currentTarget.style.transform = "scale(1.05)"; };
  const leave = e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "scale(1)"; };
  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>{children}</a>
    : <button onClick={onClick} className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>{children}</button>;
};

/* Ghost / outline secondary button */
const BtnGhost = ({ href, onClick, children }) => {
  const cls   = "px-6 py-3 rounded-full border border-border text-foreground font-medium text-sm flex items-center gap-2 hover:border-primary/50 hover:bg-primary/10";
  const style = { transition: "border-color .3s, background .3s" };
  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{children}</a>
    : <button onClick={onClick} className={cls} style={style}>{children}</button>;
};

export const Home = memo(() => {
  const toProjects = useCallback(() => document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" }), []);
  const toContact  = useCallback(() => document.getElementById("contact") ?.scrollIntoView({ behavior:"smooth" }), []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <ThemeToggle />
      <StarBackground />

      {/* Hero section */}
      <main id="home" className="relative z-10 min-h-screen px-5 sm:px-8 md:px-16 lg:px-24 pt-24 pb-16 overflow-hidden">
        <Meteors number={8} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12 min-h-[calc(100vh-96px)]">

          {/* Left — name, role, bio, CTAs, socials */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left z-10 w-full md:max-w-xl lg:max-w-2xl">
            <motion.div {...fadeUp(0)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 mb-6 md:mb-8">
              <Sparkles size={12} className="text-primary" />
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary">Open to work</span>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)}
              className="font-black tracking-tight leading-[0.92] text-foreground w-full"
              style={{ fontSize: "clamp(48px, 14vw, 96px)" }}>
              NISCHAL<br />
              <span style={{ ...GText, filter: "drop-shadow(0 0 20px hsl(var(--primary)/.4))" }}>KC</span>
            </motion.h1>

            <motion.div {...fadeUp(0.22)} className="mt-5 md:mt-7 w-full">
              <span className="text-[10px] font-black tracking-[0.55em] text-muted-foreground uppercase block mb-2">I am a</span>
              <RoleRotator />
            </motion.div>

            <motion.p {...fadeUp(0.34)}
              className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground max-w-md md:max-w-lg leading-relaxed">
              CS student from Nepal crafting{" "}
              <strong className="text-foreground font-semibold">high-performance</strong>,{" "}
              <strong className="text-foreground font-semibold">visually striking</strong>{" "}
              digital experiences — one component at a time.
            </motion.p>

            <motion.div {...fadeUp(0.44)} className="mt-6 md:mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
              <BtnGalaxy onClick={toProjects}>✦ View My Work</BtnGalaxy>
              <BtnGhost href="/nischal-cv.pdf">↓ Download CV</BtnGhost>
            </motion.div>

            <motion.div {...fadeUp(0.54)} className="mt-8 md:mt-10 flex gap-3 justify-center md:justify-start">
              {socials.map(({ Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  whileHover={{ y:-3, scale:1.1 }}
                  className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center
                             text-muted-foreground hover:text-primary hover:border-primary/50"
                  style={{ transition:"border-color .3s,color .3s" }}>
                  <Icon size={16} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — circular photo avatar with orbital rings (desktop only) */}
          <motion.div
            initial={{ opacity:0, scale:.85 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ duration:1, delay:.2, ease:[.22,1,.36,1] }}
            className="hidden md:flex relative shrink-0 items-center justify-center"
            style={{ width:300, height:300, minWidth:300 }}>

            {/* Three rotating orbital rings */}
            {[
              { inset:-28, dur:"25s",  color:"rgba(139,92,246,.18)" },
              { inset:-50, dur:"40s",  color:"rgba(0,242,255,.12)", rev:true },
              { inset:-72, dur:"60s",  color:"rgba(139,92,246,.07)", dashed:true },
            ].map((r,i) => (
              <div key={i} className="absolute rounded-full pointer-events-none"
                style={{ inset:r.inset, border:`1px ${r.dashed?"dashed":"solid"} ${r.color}`, animation:`spin ${r.dur} linear infinite ${r.rev?"reverse":""}` }} />
            ))}

            <span className="absolute text-[10px] font-bold tracking-widest text-muted-foreground whitespace-nowrap"
              style={{ top:-46, left:"50%", transform:"translateX(-50%)" }}>Full Stack Dev</span>
            <span className="absolute text-[10px] font-bold tracking-widest text-muted-foreground whitespace-nowrap"
              style={{ right:-86, top:"50%", transform:"translateY(-50%)" }}>Kathmandu, NP</span>

            {/* Cyan orbiting dot */}
            <div className="absolute" style={{ width:10, height:10, borderRadius:"50%", background:"var(--cyan)", boxShadow:"0 0 12px var(--cyan-glow)", animation:"orbit-dot 8s linear infinite", transformOrigin:"center" }} />
            {/* Violet orbiting dot */}
            <div className="absolute" style={{ width:7, height:7, borderRadius:"50%", background:"hsl(var(--primary))", boxShadow:"0 0 8px var(--p-glow)", animation:"orbit-dot-rev 14s linear infinite", transformOrigin:"center" }} />

            {/* Ambient glow blob behind avatar */}
            <div className="absolute inset-0 rounded-full pointer-events-none animate-pulse-subtle"
              style={{ background:"radial-gradient(ellipse,var(--p-glow),var(--cyan-dim),transparent 65%)", filter:"blur(20px)" }} />

            {/* Hero photo — circular crop */}
            <motion.div
              initial={{ opacity:0, scale:0.9 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ duration:0.8, delay:0.4 }}
              className="relative rounded-full overflow-hidden border-2 border-primary/30 group"
              style={{ width:220, height:220, background:"hsl(var(--card))", boxShadow:"0 0 0 8px hsl(var(--primary)/.05),0 0 50px hsl(var(--primary)/.2)" }}>
              <motion.img
                src="/hero.jpg"
                alt="Nischal KC — Full Stack Developer"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>

            {/* Floating status badge */}
            <motion.div animate={{ y:[0,-8,0] }} transition={{ repeat:Infinity, duration:3 }}
              className="absolute -bottom-4 -right-4 bg-card border border-border rounded-2xl px-3 py-2 shadow-xl">
              <p className="text-xs font-bold text-primary">🚀 Building things</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator — desktop only */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.4 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <motion.div animate={{ y:[0,7,0] }} transition={{ repeat:Infinity, duration:1.6 }}><ArrowDown size={14} /></motion.div>
        </motion.div>
      </main>

      {/* Stats counter section */}
      <StatsCounter />

      {/* About section */}
      <section id="about" className="relative z-10 py-16 md:py-20 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
        <SectionHeading tag="Who I Am" title="About" highlight="Me" />

        <motion.div {...fadeInUp(0.1)}
          className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden border border-border">

          {/* About photo — scale-in on scroll */}
          <div className="relative min-h-[280px] md:min-h-[420px] lg:min-h-[480px] overflow-hidden">
            <motion.img
              initial={{ opacity:0, scale:1.1 }}
              whileInView={{ opacity:1, scale:1 }}
              viewport={{ once:true }}
              transition={{ duration:1.2, ease:[.22,1,.36,1] }}
              src="/aboutme.jpg"
              alt="Nischal KC — developer from Nepal"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* About text — bio, skills checklist, timeline, CTA */}
          <motion.div {...fadeRight(0.15)}
            className="bg-card/80 backdrop-blur-xl p-7 md:p-10 lg:p-12 flex flex-col justify-center text-left">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-primary mb-3">Who I Am</p>
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight mb-4">
              A Developer Who Loves Building{" "}<span style={GText}>Beautiful Things</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
              I'm a CS student from Nepal who turned curiosity about the web into a passion for crafting
              interfaces that feel <em className="text-primary not-italic font-semibold">alive</em>.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              Great code is like great design — it should be <strong className="text-foreground">invisible</strong>.
            </p>

            <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6">
              {["React & Next.js","Node.js & APIs","Tailwind CSS","MongoDB & DBs","Framer Motion","Git & GitHub"].map(item => (
                <div key={item} className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                  <span className="text-primary text-xs">✦</span>{item}
                </div>
              ))}
            </div>

            {/* Journey timeline */}
            <div className="mb-6 space-y-0">
              {[
                { year:"2023", event:"Started learning web development"       },
                { year:"2024", event:"Built first full-stack project"         },
                { year:"2025", event:"Diving deep into React ecosystem"       },
                { year:"2026", event:"Open to collaborations & opportunities" },
              ].map(({ year, event }) => (
                <div key={year} className="flex gap-3 items-start">
                  <span className="text-[10px] font-black text-primary mt-2 w-9 shrink-0 text-right">{year}</span>
                  <div className="flex-1 pb-3 border-l-2 border-border pl-3 relative
                                  before:absolute before:left-[-5px] before:top-2
                                  before:w-2 before:h-2 before:rounded-full before:bg-primary
                                  before:shadow-[0_0_6px_hsl(var(--primary)/0.6)]">
                    <p className="text-xs text-foreground">{event}</p>
                  </div>
                </div>
              ))}
            </div>
            <BtnGalaxy onClick={toContact}>Get In Touch →</BtnGalaxy>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills section */}
      <section id="skills" className="relative z-10 py-16 md:py-20 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
        <SectionHeading tag="What I Know" title="Tech" highlight="Stack" />
        <motion.div {...fadeInUp(0.1)}
          className="rounded-3xl border border-border p-6 md:p-10 backdrop-blur-xl"
          style={{ background:"rgba(255,255,255,.04)" }}>
          <Skills />
        </motion.div>
      </section>

      {/* Projects section */}
      <section id="projects" className="relative z-10 py-16 md:py-20 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
        <SectionHeading tag="What I've Built" title="Featured" highlight="Work" sub="Where code meets creativity." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
        <motion.div {...fadeInUp(0.2)} className="text-center mt-10">
          <BtnGhost href="https://github.com/ninju10"><Github size={16} /> View all on GitHub</BtnGhost>
        </motion.div>
      </section>

      {/* CTA banner — radial gradient with dot grid */}
      <motion.section {...fadeInUp(0)}
        aria-label="Call to action"
        className="relative z-10 mx-5 sm:mx-8 md:mx-16 my-8 rounded-3xl overflow-hidden
                   flex flex-col items-center justify-center text-center px-6 py-16 md:py-20
                   border border-primary/20 min-h-[280px] md:min-h-[320px]">
        <div className="absolute inset-0"
          style={{ background:"radial-gradient(ellipse at 50% 110%,hsl(var(--primary)/.28) 0%,hsl(var(--background)/.97) 65%)" }} />
        <div className="absolute inset-0 opacity-25"
          style={{ backgroundImage:"radial-gradient(circle,rgba(255,255,255,.15) 1px,transparent 1px)", backgroundSize:"32px 32px" }} />
        <div className="relative z-10 max-w-xl mx-auto">
          <p className="text-[11px] font-bold tracking-[0.45em] uppercase text-primary mb-3">Let's Work Together</p>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-foreground mb-4 leading-tight">
            Let's Build Something<br /><span style={GText}>Amazing Together</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base mx-auto mb-7 leading-relaxed">
            Have a project in mind? I'm available for freelance work and collaborations.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <BtnGalaxy onClick={toContact}>Start a Project →</BtnGalaxy>
            <BtnGhost href="https://github.com/ninju10"><Github size={15} /> View GitHub</BtnGhost>
          </div>
        </div>
      </motion.section>

      {/* Contact form section */}
      <Contact />

      {/* Footer — 3 column grid */}
      <footer className="relative z-10 border-t border-border" role="contentinfo">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 pt-12 pb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">

            <div className="text-left">
              <div className="text-xl font-black mb-3" style={{ ...GText, fontFamily:"Syne,sans-serif" }}>NISCHAL KC</div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-[220px]">
                CS student & self-taught developer from Nepal.
              </p>
              <div className="flex gap-2 flex-wrap">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center
                               text-muted-foreground hover:text-primary hover:border-primary/50"
                    style={{ transition:"border-color .3s,color .3s" }}>
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            <nav aria-label="Footer navigation" className="text-left">
              <h4 className="text-sm font-bold text-foreground mb-4">Quick Links</h4>
              {["Home","About","Skills","Projects","Contact"].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`}
                  className="block text-sm text-muted-foreground mb-2 hover:text-primary"
                  style={{ transition:"color .2s" }}>{link}</a>
              ))}
            </nav>

            <address className="text-left not-italic">
              <h4 className="text-sm font-bold text-foreground mb-4">Get In Touch</h4>
              {[
                { icon:"📍", text:"Kathmandu, Nepal"          },
                { icon:"✉️", text:"kcnischal255@gmail.com"    },
                { icon:"🐙", text:"github.com/ninju10"        },
                { icon:"💼", text:"linkedin.com/in/nischalkc" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <span aria-hidden="true">{icon}</span><span className="break-all">{text}</span>
                </div>
              ))}
            </address>
          </div>

          <div className="border-t border-border pt-5 text-center text-xs text-muted-foreground">
            <span>© 2026 </span>
            <span className="font-bold" style={GText}>Nischal KC</span>
            <span> · Built with React & Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
});

export default Home;
