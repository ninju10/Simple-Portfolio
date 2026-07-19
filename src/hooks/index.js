import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { reposFallback } from "../data/reposFallback";

/* ---------- reduced motion ---------- */
export function useReducedMotionPref() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = (e) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/* ---------- mobile detection ---------- */
export function useIsMobile(breakpoint = 768) {
  const [mobile, setMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < breakpoint
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const on = (e) => setMobile(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [breakpoint]);
  return mobile;
}

/* ---------- scroll progress / direction / velocity ---------- */
export function useScrollState() {
  const [state, setState] = useState({ progress: 0, direction: 1, velocity: 0 });
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let raf = 0;
    let idle;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const t = performance.now();
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const v = ((y - lastY) / Math.max(t - lastT, 1)) * 16; // px per frame-ish
        setState({
          progress: Math.min(Math.max(y / max, 0), 1),
          direction: y >= lastY ? 1 : -1,
          velocity: Math.max(Math.min(v, 40), -40),
        });
        lastY = y;
        lastT = t;
        clearTimeout(idle);
        idle = setTimeout(() => setState((s) => ({ ...s, velocity: 0 })), 140);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(idle);
    };
  }, []);
  return state;
}

/* ---------- active section ---------- */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - window.innerHeight * 0.4) {
          setActive(ids[i]);
          return;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

/* ---------- GitHub repos (cached, graceful fallback) ---------- */
const GH_URL = "https://api.github.com/users/ninju10/repos?sort=updated&per_page=100";
const CACHE_KEY = "gh-repos-ninju10-v1";
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

function readRepoCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw);
    return { fresh: Date.now() - at < CACHE_TTL, data };
  } catch {
    return null;
  }
}

export function useGithubRepos() {
  const [repos, setRepos] = useState(() => readRepoCache()?.fresh ? readRepoCache().data : null);
  const [status, setStatus] = useState(() => (readRepoCache()?.fresh ? "cached" : "loading"));

  useEffect(() => {
    const cache = readRepoCache();
    if (cache?.fresh) return; // fresh cache already loaded via the state initializer
    let alive = true;

    fetch(GH_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`GitHub API ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!alive) return;
        const slim = data.map((r) => ({
          name: r.name,
          description: r.description,
          language: r.language,
          fork: r.fork,
          stargazers_count: r.stargazers_count,
          forks_count: r.forks_count,
          topics: r.topics || [],
          homepage: r.homepage,
          html_url: r.html_url,
          pushed_at: r.pushed_at,
        }));
        setRepos(slim);
        setStatus("live");
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: slim }));
        } catch { /* storage full — fine */ }
      })
      .catch(() => {
        if (!alive) return;
        if (cache?.data) {
          setRepos(cache.data);
          setStatus("cached");
        } else {
          setRepos(reposFallback);
          setStatus("fallback");
        }
      });
    return () => { alive = false; };
  }, []);

  return { repos, status, loading: repos === null };
}

/* ---------- repo categorisation shared by Projects + GitHub sections ---------- */
export function categorizeRepo(r) {
  const n = r.name.toLowerCase();
  const cats = [];
  if (r.fork) cats.push("Collaborations");
  if (r.language === "Python" || r.language === "Jupyter Notebook") cats.push("Python");
  if (n.includes("car-price") || n.includes("machine")) cats.push("Machine Learning");
  if (n.includes("network")) cats.push("Networking");
  if (["CSS", "JavaScript", "HTML"].includes(r.language) || n.includes("web") || n.includes("portfolio") || n.includes("cosmara")) cats.push("Web");
  if (n.includes("learning") || n.includes("simple-info") || n.includes("cg-bct")) cats.push("Learning Labs");
  if (["Simple-Portfolio", "Cosmara", "Car-price-predictions"].includes(r.name)) cats.push("Featured");
  return cats;
}

export function humanizeRepoName(name) {
  return name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
}

/* ---------- tiny synthesized sound effects (off by default) ---------- */
export function useSound() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);

  const play = useCallback(
    (kind) => {
      if (!enabled) return;
      try {
        ctxRef.current ??= new (window.AudioContext || window.webkitAudioContext)();
        const ctx = ctxRef.current;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g).connect(ctx.destination);
        const t = ctx.currentTime;
        const presets = {
          click: { f0: 660, f1: 880, dur: 0.08, type: "square", vol: 0.04 },
          launch: { f0: 120, f1: 720, dur: 0.5, type: "sawtooth", vol: 0.05 },
          select: { f0: 440, f1: 990, dur: 0.16, type: "triangle", vol: 0.05 },
          send: { f0: 300, f1: 1200, dur: 0.6, type: "sine", vol: 0.05 },
        };
        const p = presets[kind] || presets.click;
        o.type = p.type;
        o.frequency.setValueAtTime(p.f0, t);
        o.frequency.exponentialRampToValueAtTime(p.f1, t + p.dur);
        g.gain.setValueAtTime(p.vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);
        o.start(t);
        o.stop(t + p.dur + 0.02);
      } catch { /* audio unavailable */ }
    },
    [enabled]
  );

  return useMemo(() => ({ enabled, setEnabled, play }), [enabled, play]);
}
