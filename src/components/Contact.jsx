import { useState, memo } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, Github, Linkedin, Facebook, Instagram, CheckCircle } from "lucide-react";

const G = "linear-gradient(90deg, var(--cyan), hsl(var(--primary)))";
const fadeInUp = (d=0) => ({ initial:{opacity:0,y:24}, whileInView:{opacity:1,y:0}, viewport:{once:true}, transition:{duration:.6,delay:d,ease:[.22,1,.36,1]} });

const socials = [
  { Icon:Github,    href:"https://github.com/ninju10",         label:"GitHub"    },
  { Icon:Linkedin,  href:"https://linkedin.com/in/nischalkc",  label:"LinkedIn"  },
  { Icon:Facebook,  href:"https://facebook.com/nischalkc",     label:"Facebook"  },
  { Icon:Instagram, href:"https://instagram.com/nischal_kc10", label:"Instagram" },
];

export const Contact = memo(() => {
  const [form,      setForm]      = useState({ name:"", email:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const [focused,   setFocused]   = useState(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); setTimeout(() => setSubmitted(true), 400); };

  return (
    <section id="contact" className="relative z-10 py-16 md:py-24 px-5 sm:px-8 md:px-16 max-w-5xl mx-auto">
      <motion.div {...fadeInUp(0)} className="text-center mb-12 md:mb-16">
        <span className="inline-block text-xs font-bold tracking-[0.45em] uppercase text-primary mb-4
                         px-4 py-1.5 rounded-full border border-primary/25 bg-primary/10">
          Get In Touch
        </span>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground">
          Let's{" "}
          <span style={{ background:G, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
            Connect
          </span>
        </h2>
        <div className="h-[2px] w-14 mx-auto mt-3 rounded-full" style={{ background:G }} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

        {/* Contact info — email, location, availability */}
        <motion.div {...fadeInUp(0.1)} className="space-y-4">
          {[
            { Icon:Mail,  label:"Email",     value:"kcnischal255@gmail.com", href:"mailto:kcnischal255@gmail.com" },
            { Icon:MapPin,label:"Location",  value:"Kathmandu, Nepal",       href:"#" },
            { Icon:Phone, label:"Available", value:"Mon–Fri, 9AM–6PM NPT",   href:"#" },
          ].map(({ Icon, label, value, href }) => (
            <a key={label} href={href} className="flex items-center gap-3 group">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0
                              group-hover:border-primary/50 group-hover:bg-primary/20"
                style={{ transition:"background .3s,border-color .3s" }}>
                <Icon size={16} className="text-primary" />
              </div>
              <div className="text-left min-w-0">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{label}</p>
                <p className="font-semibold text-foreground text-sm truncate">{value}</p>
              </div>
            </a>
          ))}

          <div className="pt-1">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3">Find me on</p>
            <div className="flex gap-2 flex-wrap">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center
                             text-muted-foreground hover:text-primary hover:border-primary/50 hover:scale-110"
                  style={{ transition:"border-color .3s,color .3s,transform .25s" }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Freelance availability indicator */}
          <div className="flex items-center gap-3 py-3 px-4 rounded-2xl w-fit bg-green-500/10 border border-green-500/20">
            <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
            </span>
            <span className="text-sm font-semibold text-green-400">Available for freelance work</span>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div {...fadeInUp(0.15)}>
          {submitted ? (
            <motion.div initial={{ scale:.85, opacity:0 }} animate={{ scale:1, opacity:1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
              role="status" aria-live="polite">
              <CheckCircle size={56} className="text-green-400 mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
              <p className="text-muted-foreground text-sm">Thanks for reaching out. I'll get back to you soon.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name:"", email:"", message:"" }); }}
                className="mt-5 text-sm text-primary hover:underline">Send another message</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {[
                { name:"name",  label:"Your Name",     type:"text",  ph:"Nischal KC"        },
                { name:"email", label:"Email Address", type:"email", ph:"hello@example.com" },
              ].map(f => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="block text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2">{f.label}</label>
                  <input id={f.name} type={f.type} name={f.name} value={form[f.name]} onChange={handleChange}
                    onFocus={() => setFocused(f.name)} onBlur={() => setFocused(null)}
                    placeholder={f.ph} required autoComplete={f.name}
                    className={`w-full px-4 py-3 rounded-xl bg-card text-foreground
                                placeholder:text-muted-foreground/50 outline-none border text-sm
                                ${focused===f.name ? "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.15)]" : "border-border"}`}
                    style={{ transition:"border-color .2s,box-shadow .2s" }} />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="block text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2">Message</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange}
                  onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                  placeholder="Tell me about your project..." required rows={5}
                  className={`w-full px-4 py-3 rounded-xl bg-card text-foreground text-sm
                              placeholder:text-muted-foreground/50 outline-none resize-none border
                              ${focused==="message" ? "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.15)]" : "border-border"}`}
                  style={{ transition:"border-color .2s,box-shadow .2s" }} />
              </div>
              <motion.button type="submit" whileHover={{ scale:1.02 }} whileTap={{ scale:.97 }}
                className="w-full py-3.5 rounded-full font-bold text-white flex items-center justify-center gap-2 text-sm"
                style={{ background:G, transition:"box-shadow .3s" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow="0 0 24px var(--cyan-glow)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow="none"}>
                <Send size={15} /> Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
});
Contact.displayName = "Contact";
