import { memo } from "react";
import { motion } from "framer-motion";

const skills = [
  { name:"React",         icon:"⚛️", level:90, color:"#61DAFB" },
  { name:"JavaScript",    icon:"🟨", level:92, color:"#F7DF1E" },
  { name:"Tailwind CSS",  icon:"🎨", level:95, color:"#38BDF8" },
  { name:"HTML & CSS",    icon:"🌐", level:95, color:"#E34C26" },
  { name:"Node.js",       icon:"🟢", level:70, color:"#68A063" },
  { name:"MongoDB",       icon:"🍃", level:65, color:"#4FAE55" },
  { name:"Framer Motion", icon:"🎬", level:80, color:"#BB4FF0" },
  { name:"Git & GitHub",  icon:"🐙", level:85, color:"#F05032" },
  { name:"Python",        icon:"🐍", level:60, color:"#3572A5" },
  { name:"Figma",         icon:"🎭", level:70, color:"#F24E1E" },
];

export const Skills = memo(() => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-5">
    {skills.map((skill, i) => (
      <motion.div key={skill.name}
        initial={{ opacity:0, x: i%2===0 ? -16 : 16 }}
        whileInView={{ opacity:1, x:0 }}
        viewport={{ once:true }}
        transition={{ delay:i*.05, duration:.5, ease:[.22,1,.36,1] }}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-foreground flex items-center gap-2">
            <span aria-hidden="true">{skill.icon}</span>
            {skill.name}
          </span>
          <span className="text-xs font-bold text-muted-foreground" aria-label={`${skill.level} percent`}>{skill.level}%</span>
        </div>
        {/* Animated skill bar */}
        <div className="h-[5px] rounded-full overflow-hidden" style={{ background:"hsl(var(--border))" }}
          role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
          <motion.div
            initial={{ width:0 }}
            whileInView={{ width:`${skill.level}%` }}
            viewport={{ once:true }}
            transition={{ delay:i*.05+.2, duration:1.1, ease:[.22,1,.36,1] }}
            className="h-full rounded-full"
            style={{ background:`linear-gradient(90deg,${skill.color}60,${skill.color})`, boxShadow:`0 0 8px ${skill.color}55` }}
          />
        </div>
      </motion.div>
    ))}
  </div>
));
Skills.displayName = "Skills";
