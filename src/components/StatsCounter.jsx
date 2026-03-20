import { useEffect, useRef, useState, memo } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value:15,  suffix:"+", label:"Projects Built" },
  { value:2,   suffix:"+", label:"Years Coding"   },
  { value:8,   suffix:"+", label:"Technologies"   },
  { value:100, suffix:"%", label:"Passion"         },
];

const G = "linear-gradient(135deg, var(--cyan), hsl(var(--primary)))";

/* Animates a number from 0 to value using ease-out cubic */
const Counter = memo(({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const tick = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) requestAnimationFrame(tick); else setCount(value);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
});
Counter.displayName = "Counter";

export const StatsCounter = memo(() => (
  <div className="relative z-10 py-12 md:py-16 px-5 sm:px-8 md:px-16 max-w-5xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

      {/* Left — heading and description */}
      <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
        viewport={{ once:true }} transition={{ duration:.65, ease:[.22,1,.36,1] }}
        className="text-center md:text-left">
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground leading-tight mb-3">
          Building Digital<br />Experiences<br />
          <span style={{ background:G, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
            For Everyone
          </span>
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
          From sleek frontends to robust backends — crafting full-stack solutions
          that are fast, beautiful, and built to last.
        </p>
      </motion.div>

      {/* Right — 2×2 animated stat grid */}
      <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
        viewport={{ once:true }} transition={{ duration:.65, delay:.1, ease:[.22,1,.36,1] }}
        className="grid grid-cols-2 gap-[2px] rounded-2xl overflow-hidden"
        style={{ background:"hsl(var(--border))" }}>
        {stats.map(stat => (
          <div key={stat.label}
            className="bg-card py-7 px-4 text-center hover:bg-primary/5 transition-colors duration-300">
            <div className="text-3xl md:text-4xl lg:text-5xl font-black mb-1"
              style={{ background:G, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", fontFamily:"Syne,sans-serif" }}>
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</p>
          </div>
        ))}
      </motion.div>

    </div>
  </div>
));
StatsCounter.displayName = "StatsCounter";
