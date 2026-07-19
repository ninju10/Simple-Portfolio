import { memo, useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star, GitFork, Clock, X } from "lucide-react";
import { SectionHeading, Panel, CartoonButton, SpeechBubble } from "./ui";
import { CartoonPlanet, RobotSVG } from "./art";
import { useGithubRepos, categorizeRepo, humanizeRepoName, useIsMobile } from "../hooks";
import { useSfx } from "../context/SoundContext";
import { profile } from "../data/profile";

const FILTERS = ["All", "Featured", "Python", "Web", "Networking", "Machine Learning", "Learning Labs", "Collaborations"];

const FILTER_COLORS = {
  All: "var(--yellow)", Featured: "var(--orange)", Python: "var(--green)", Web: "var(--pink)",
  Networking: "var(--cyan)", "Machine Learning": "var(--purple)", "Learning Labs": "var(--blue)", Collaborations: "var(--yellow)",
};

function planetKind(repo, cats) {
  if (cats.includes("Machine Learning")) return "ai";
  if (cats.includes("Networking")) return "network";
  if (repo.fork) return "fork";
  if (cats.includes("Learning Labs")) return "lab";
  if (cats.includes("Python")) return "tech";
  if (cats.includes("Web")) return "web";
  return "collab";
}

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* ------------ single project planet card ------------ */
const ProjectCard = ({ repo, cats, onOpen, index }) => (
  <motion.button
    type="button"
    onClick={() => onOpen(repo)}
    initial={{ opacity: 0, y: 36, scale: 0.9 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    whileHover={{ y: -8, rotate: -0.8, scale: 1.02 }}
    whileTap={{ scale: 0.96 }}
    transition={{ type: "spring", stiffness: 240, damping: 17, delay: (index % 3) * 0.07 }}
    className="comic-panel p-5 text-left cursor-pointer w-full h-full flex flex-col"
    style={{ borderTopColor: FILTER_COLORS[cats.find((c) => FILTER_COLORS[c])] || "var(--purple)", borderTopWidth: 6 }}
    aria-label={`Open project ${humanizeRepoName(repo.name)}`}
  >
    <div className="flex items-start justify-between gap-3">
      <div className="anim-bob" style={{ animationDelay: `${index * 0.4}s` }}>
        <CartoonPlanet kind={planetKind(repo, cats)} size={76} ring={index % 4 === 1} />
      </div>
      <div className="flex flex-col items-end gap-1.5">
        {repo.fork && (
          <span className="comic-chip" style={{ background: "var(--orange)", color: "var(--ink)", fontSize: 9, padding: "3px 9px" }}>
            <GitFork size={10} /> fork
          </span>
        )}
        {repo.language && (
          <span className="comic-chip" style={{ background: "var(--panel-2)", color: "var(--text)", fontSize: 9, padding: "3px 9px" }}>
            {repo.language}
          </span>
        )}
      </div>
    </div>
    <h3 className="mt-3 font-extrabold text-lg leading-snug capitalize" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
      {humanizeRepoName(repo.name)}
    </h3>
    <p className="mt-1.5 text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
      {repo.description || "No description on GitHub yet."}
    </p>
    <div className="mt-4 flex items-center gap-4 text-xs font-bold ui-label" style={{ color: "var(--muted)" }}>
      <span className="flex items-center gap-1"><Star size={12} /> {repo.stargazers_count}</span>
      <span className="flex items-center gap-1"><GitFork size={12} /> {repo.forks_count}</span>
      <span className="flex items-center gap-1 ml-auto"><Clock size={12} /> {fmtDate(repo.pushed_at)}</span>
    </div>
  </motion.button>
);

/* ------------ detail modal ------------ */
const ProjectModal = ({ repo, cats, onClose }) => {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const chips = [repo.language, ...(repo.topics || [])].filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[85] flex items-center justify-center p-4"
      style={{ background: "rgba(7, 6, 24, 0.75)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${humanizeRepoName(repo.name)}`}
    >
      <motion.div
        initial={{ scale: 0.6, y: 60, rotate: -3 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.7, y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="comic-panel w-full max-w-lg p-6 md:p-7 max-h-[86vh] overflow-y-auto"
        style={{ borderTopColor: "var(--pink)", borderTopWidth: 7 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <motion.div initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}>
            <CartoonPlanet kind={planetKind(repo, cats)} size={104} ring />
          </motion.div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close project details"
            className="comic-chip cursor-pointer"
            style={{ background: "var(--pink)", color: "var(--ink)", padding: "8px 10px" }}
          >
            <X size={15} />
          </button>
        </div>

        <h3 className="mt-3 text-2xl font-extrabold capitalize display-outline" style={{ color: "var(--cyan)" }}>
          {humanizeRepoName(repo.name)}
        </h3>
        <p className="text-[11px] ui-label mt-1" style={{ color: "var(--muted)" }}>
          {repo.name} · {repo.fork ? "forked collaboration" : "original repository"} · updated {fmtDate(repo.pushed_at)}
        </p>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text)" }}>
          {repo.description || "This repository has no description on GitHub yet — open it to explore the code."}
        </p>

        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {chips.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 14, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 14, delay: 0.15 + i * 0.06 }}
                className="comic-chip"
                style={{ background: "var(--panel-2)", color: "var(--text)", fontSize: 10 }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center gap-5 text-xs font-bold ui-label" style={{ color: "var(--muted)" }}>
          <span className="flex items-center gap-1"><Star size={13} /> {repo.stargazers_count} stars</span>
          <span className="flex items-center gap-1"><GitFork size={13} /> {repo.forks_count} forks</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <CartoonButton href={repo.html_url} color="var(--purple)" textColor="#fff"><Github size={15} /> View on GitHub</CartoonButton>
          {repo.homepage && (
            <CartoonButton href={repo.homepage} color="var(--green)"><ExternalLink size={15} /> Live site</CartoonButton>
          )}
        </div>

        <div className="mt-6 flex items-end gap-3">
          <div className="shrink-0"><RobotSVG size={46} /></div>
          <SpeechBubble tailSide="left" className="text-xs">
            {repo.fork
              ? "Status: a fork — Nischal collaborates on this one with its original crew."
              : `Status: original mission, last active ${fmtDate(repo.pushed_at)}.`}
          </SpeechBubble>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ------------ skeleton while loading ------------ */
const Skeletons = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-hidden="true">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="comic-panel p-5" style={{ borderTopWidth: 6, borderTopColor: "var(--line)" }}>
        <div className="w-[76px] h-[76px] rounded-full" style={{ background: "var(--panel-2)", animation: "blink-light 1.4s ease-in-out infinite" }} />
        <div className="mt-4 h-4 rounded-full w-3/4" style={{ background: "var(--panel-2)" }} />
        <div className="mt-3 h-3 rounded-full w-full" style={{ background: "var(--panel-2)" }} />
        <div className="mt-2 h-3 rounded-full w-2/3" style={{ background: "var(--panel-2)" }} />
      </div>
    ))}
  </div>
);

/* ------------ section ------------ */
const Projects = memo(() => {
  const { repos, status, loading } = useGithubRepos();
  const isMobile = useIsMobile();
  const { play } = useSfx();
  const [filter, setFilter] = useState("All");
  const [openRepo, setOpenRepo] = useState(null);

  /* real repos only; the profile README repo is not a project */
  const items = useMemo(() => {
    if (!repos) return [];
    return repos
      .filter((r) => r.name.toLowerCase() !== profile.githubUser)
      .map((r) => ({ repo: r, cats: categorizeRepo(r) }));
  }, [repos]);

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter(({ cats }) => cats.includes(filter))),
    [items, filter]
  );

  const openCats = openRepo ? categorizeRepo(openRepo) : [];

  return (
    <section id="projects" className="relative z-10 py-20 md:py-28 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto" aria-label="Projects">
      <SectionHeading
        eyebrow="PROJECTS // KNOWN WORLDS"
        title="The project universe"
        sub={`Loaded straight from github.com/${profile.githubUser} — every planet is a real repository.`}
        color="var(--pink)"
      />

      {/* filters */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-10" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <motion.button
            key={f}
            type="button"
            onClick={() => { setFilter(f); play("select"); }}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            aria-pressed={filter === f}
            className="comic-chip cursor-pointer"
            style={{
              background: filter === f ? FILTER_COLORS[f] : "var(--panel)",
              color: filter === f ? "var(--ink)" : "var(--muted)",
              fontSize: 10,
            }}
          >
            {f}
          </motion.button>
        ))}
      </div>

      {loading ? (
        <Skeletons />
      ) : (
        <>
          {status === "fallback" && (
            <p className="text-center text-xs ui-label mb-6 comic-chip mx-auto flex w-fit" style={{ background: "var(--orange)", color: "var(--ink)" }}>
              ⚠ GitHub signal lost — showing the last known map (July 2026)
            </p>
          )}
          <AnimatePresence mode="popLayout">
            {visible.length === 0 ? (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm py-10" style={{ color: "var(--muted)" }}>
                No worlds charted in this sector yet. Try another filter!
              </motion.p>
            ) : (
              <motion.div layout className={isMobile ? "swipe-row" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"}>
                {visible.map(({ repo, cats }, i) => (
                  <ProjectCard key={repo.name} repo={repo} cats={cats} index={i} onOpen={(r) => { setOpenRepo(r); play("select"); }} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          {isMobile && visible.length > 1 && (
            <p className="text-center text-[10px] ui-label mt-1" style={{ color: "var(--muted)" }}>← swipe to explore →</p>
          )}
        </>
      )}

      <div className="text-center mt-12">
        <CartoonButton href={`https://github.com/${profile.githubUser}?tab=repositories`} color="var(--panel)" textColor="var(--text)">
          <Github size={15} /> Browse all repositories
        </CartoonButton>
      </div>

      <AnimatePresence>
        {openRepo && <ProjectModal repo={openRepo} cats={openCats} onClose={() => setOpenRepo(null)} />}
      </AnimatePresence>
    </section>
  );
});
Projects.displayName = "Projects";

export default Projects;
