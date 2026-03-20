import { memo } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export const ProjectCard = memo(({ project, index }) => (
  <motion.div
    initial={{ opacity:0, y:30 }}
    whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true }}
    transition={{ delay:index*.1, ease:[.22,1,.36,1] }}
    whileHover={{ y:-5 }}
    className="group relative rounded-2xl overflow-hidden border border-border bg-card">
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
      style={{ boxShadow:`0 0 40px ${project.color}22,inset 0 0 40px ${project.color}08`, transition:"opacity .4s" }} />
    <div className="h-[3px]" style={{ background:`linear-gradient(90deg,transparent,${project.color},transparent)` }} />
    <div className="p-5 md:p-7">
      <div className="flex justify-between items-start mb-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black"
          style={{ background:`${project.color}20`, border:`1px solid ${project.color}35`, color:project.color }}>
          {project.title[0]}
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all">
            <Github size={14} />
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live"
            className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all">
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
      <h3 className="text-lg md:text-xl font-bold mb-2" style={{ color:project.color }}>{project.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-left">{project.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map(t => (
          <span key={t} className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-semibold"
            style={{ background:`${project.color}12`, color:project.color, border:`1px solid ${project.color}28` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
));
ProjectCard.displayName = "ProjectCard";
