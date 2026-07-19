import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, FolderGit2 } from "lucide-react";
import { SectionHeading, Panel, CartoonButton, SpeechBubble } from "./ui";
import { RobotSVG } from "./art";
import { useGithubRepos, humanizeRepoName } from "../hooks";
import { useReducedMotionPref } from "../hooks";
import { profile } from "../data/profile";

const LANG_COLORS = {
  JavaScript: "var(--yellow)", CSS: "var(--pink)", Python: "var(--green)",
  "Jupyter Notebook": "var(--orange)", HTML: "var(--cyan)", Other: "var(--purple)",
};

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* Rotating radar sweep */
const Radar = ({ reduced }) => (
  <svg viewBox="0 0 100 100" className="w-full max-w-[130px] mx-auto" aria-hidden="true">
    {[42, 30, 18].map((r) => (
      <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="var(--line)" strokeWidth="2" />
    ))}
    <line x1="8" y1="50" x2="92" y2="50" stroke="var(--line)" strokeWidth="1.5" />
    <line x1="50" y1="8" x2="50" y2="92" stroke="var(--line)" strokeWidth="1.5" />
    <g style={{ transformOrigin: "50px 50px", animation: reduced ? "none" : "spin-slow 4s linear infinite" }}>
      <path d="M50 50 L50 8 A42 42 0 0 1 76 16 Z" fill="var(--green)" opacity="0.45" />
    </g>
    <circle cx="66" cy="34" r="3.5" fill="var(--pink)" stroke="var(--ink)" strokeWidth="2">
      {!reduced && <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />}
    </circle>
    <circle cx="38" cy="62" r="3" fill="var(--cyan)" stroke="var(--ink)" strokeWidth="2">
      {!reduced && <animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" repeatCount="indefinite" />}
    </circle>
    <circle cx="50" cy="50" r="44" fill="none" stroke="var(--ink)" strokeWidth="3.5" />
  </svg>
);

/* GitHub mission control — every number computed from the live repo list. */
const GitHubMissionControl = memo(() => {
  const { repos, status, loading } = useGithubRepos();
  const reduced = useReducedMotionPref();

  const stats = useMemo(() => {
    if (!repos) return null;
    const projects = repos.filter((r) => r.name.toLowerCase() !== profile.githubUser);
    const stars = projects.reduce((s, r) => s + r.stargazers_count, 0);
    const forks = projects.reduce((s, r) => s + r.forks_count, 0);
    const langCount = {};
    projects.forEach((r) => {
      const l = r.language || "Other";
      langCount[l] = (langCount[l] || 0) + 1;
    });
    const langs = Object.entries(langCount)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count, pct: Math.round((count / projects.length) * 100) }));
    const recent = [...projects].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 4);
    return { total: projects.length, stars, forks, langs, recent };
  }, [repos]);

  return (
    <section id="github" className="relative z-10 py-20 md:py-28 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto" aria-label="GitHub activity">
      <SectionHeading
        eyebrow="GITHUB // MISSION CONTROL"
        title="Live telemetry"
        sub="Real numbers, straight from the GitHub API. Cached locally so the console stays fast."
        color="var(--orange)"
      />

      {loading ? (
        <div className="comic-panel p-10 text-center" style={{ borderTopColor: "var(--orange)", borderTopWidth: 6 }} role="status">
          <div className="anim-bob mx-auto w-fit"><RobotSVG size={70} /></div>
          <p className="mt-4 text-sm font-bold" style={{ color: "var(--muted)" }}>Establishing uplink to GitHub…</p>
          <div className="flex justify-center gap-2 mt-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--orange)", border: "2px solid var(--ink)", animation: `blink-light 1s ${i * 0.25}s infinite` }} />
            ))}
          </div>
        </div>
      ) : !stats ? null : (
        <>
          {status === "fallback" && (
            <div className="comic-panel p-5 mb-8 flex items-center gap-4" style={{ borderTopColor: "var(--pink)", borderTopWidth: 6 }} role="alert">
              <RobotSVG size={52} />
              <SpeechBubble tailSide="left" className="text-xs">
                Uh oh — the GitHub API is out of range (offline or rate-limited). These readings are from the last successful scan.
              </SpeechBubble>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* stat dials */}
            <Panel accent="var(--orange)" className="p-6" tilt={-0.6}>
              <p className="ui-label text-[10px] mb-4 flex items-center gap-2" style={{ color: "var(--muted)" }}>
                <span className="w-2 h-2 rounded-full" style={{ background: "var(--green)", animation: reduced ? "none" : "blink-light 1.3s infinite" }} />
                Fleet status {status === "live" ? "· live" : status === "cached" ? "· cached" : "· last known"}
              </p>
              {[
                { Icon: FolderGit2, label: "Public repositories", value: stats.total, color: "var(--cyan)" },
                { Icon: Star, label: "Stars collected", value: stats.stars, color: "var(--yellow)" },
                { Icon: GitFork, label: "Forks of my work", value: stats.forks, color: "var(--pink)" },
              ].map(({ Icon, label, value, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 260, damping: 18 }}
                  className="flex items-center gap-3 py-2.5"
                  style={{ borderBottom: i < 2 ? "2px dashed var(--line)" : "none" }}
                >
                  <span className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background: color, border: "3px solid var(--ink)" }}>
                    <Icon size={17} style={{ color: "var(--ink)" }} />
                  </span>
                  <div>
                    <p className="text-2xl font-extrabold leading-none" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>{value}</p>
                    <p className="text-[10px] ui-label mt-1" style={{ color: "var(--muted)" }}>{label}</p>
                  </div>
                </motion.div>
              ))}
              <div className="mt-5"><Radar reduced={reduced} /></div>
            </Panel>

            {/* language bars */}
            <Panel accent="var(--green)" className="p-6" tilt={0.5}>
              <p className="ui-label text-[10px] mb-5" style={{ color: "var(--muted)" }}>Primary languages</p>
              <div className="space-y-4">
                {stats.langs.map((l, i) => (
                  <div key={l.name}>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span style={{ color: "var(--text)" }}>{l.name}</span>
                      <span style={{ color: "var(--muted)" }}>{l.count} repo{l.count > 1 ? "s" : ""}</span>
                    </div>
                    <div className="h-4 rounded-full overflow-hidden" style={{ background: "var(--panel-2)", border: "2.5px solid var(--ink)" }}
                      role="img" aria-label={`${l.name}: ${l.count} repositories (${l.pct}%)`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.15 + i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: LANG_COLORS[l.name] || "var(--purple)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-end gap-2">
                <div className="shrink-0 anim-bob"><RobotSVG size={44} /></div>
                <SpeechBubble tailSide="left" className="text-[11px]">
                  Scanning… mostly {stats.langs[0]?.name} out here!
                </SpeechBubble>
              </div>
            </Panel>

            {/* recent activity */}
            <Panel accent="var(--cyan)" className="p-6" tilt={-0.4}>
              <p className="ui-label text-[10px] mb-4" style={{ color: "var(--muted)" }}>Recently updated</p>
              <ul className="space-y-3" role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {stats.recent.map((r, i) => (
                  <motion.li
                    key={r.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, type: "spring", stiffness: 280, damping: 18 }}
                  >
                    <a
                      href={r.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 rounded-2xl"
                      style={{ background: "var(--panel-2)", border: "2.5px solid var(--ink)", boxShadow: "2.5px 2.5px 0 var(--shadow)", textDecoration: "none" }}
                    >
                      <p className="text-sm font-extrabold capitalize truncate" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
                        {humanizeRepoName(r.name)}
                      </p>
                      <p className="text-[10px] ui-label mt-0.5" style={{ color: "var(--muted)" }}>
                        {r.language || "docs"} · {fmtDate(r.pushed_at)}
                      </p>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-5 text-center">
                <CartoonButton href={`https://github.com/${profile.githubUser}`} color="var(--purple)" textColor="#fff">
                  <Github size={15} /> Open GitHub profile
                </CartoonButton>
              </div>
            </Panel>
          </div>
        </>
      )}
    </section>
  );
});
GitHubMissionControl.displayName = "GitHubMissionControl";

export default GitHubMissionControl;
